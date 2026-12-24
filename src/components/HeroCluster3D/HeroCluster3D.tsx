"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import type { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import {
  edgeGeometry,
  flatOutline,
  surfaceMaterial,
  wideLineMaterial,
} from "@/components/three/wideLines";

export interface HeroClusterInfo {
  id: string;
  label: string;
  role: string;
  accent: string;
}

const CLUSTERS: Array<{
  id: string;
  label: string;
  role: string;
  pos: [number, number, number];
  size: [number, number, number];
  layers: number;
  baseColor: number;
  edgeColor: number;
  topAccent: number;
  accentHex: string;
}> = [
  {
    id: "infra",
    label: "infra",
    role: "Dedicated infrastructure cluster",
    pos: [0, 0.28, -1.95],
    size: [2.25, 0.56, 1.2],
    layers: 3,
    baseColor: 0x16191d,
    edgeColor: 0x4c8dff,
    topAccent: 0x4c8dff,
    accentHex: "#4C8DFF",
  },
  {
    id: "prod-main",
    label: "prod-main",
    role: "Production workload · active",
    pos: [-2.45, 0.04, 0.45],
    size: [1.32, 0.44, 1.05],
    layers: 2,
    baseColor: 0x121519,
    edgeColor: 0x34b27b,
    topAccent: 0x34b27b,
    accentHex: "#34B27B",
  },
  {
    id: "prod-backup",
    label: "prod-backup",
    role: "Production workload · failover standby",
    pos: [-0.88, -0.02, 0.45],
    size: [1.24, 0.36, 1.0],
    layers: 2,
    baseColor: 0x111418,
    edgeColor: 0x2b6e52,
    topAccent: 0x2b6e52,
    accentHex: "#34B27B",
  },
  {
    id: "prod-proxy",
    label: "prod-proxy",
    role: "Production reverse proxy · routes to main or backup",
    pos: [-1.66, -0.02, 1.98],
    size: [1.22, 0.24, 0.56],
    layers: 1,
    baseColor: 0x111514,
    edgeColor: 0x34b27b,
    topAccent: 0x34b27b,
    accentHex: "#34B27B",
  },
  {
    id: "dev-backup",
    label: "dev-backup",
    role: "Development workload · failover standby",
    pos: [0.88, -0.04, 0.45],
    size: [1.2, 0.34, 0.98],
    layers: 1,
    baseColor: 0x101215,
    edgeColor: 0x343a44,
    topAccent: 0x49515e,
    accentHex: "#8E95A0",
  },
  {
    id: "dev-main",
    label: "dev-main",
    role: "Development workload · active",
    pos: [2.45, 0.02, 0.45],
    size: [1.3, 0.4, 1.02],
    layers: 2,
    baseColor: 0x121519,
    edgeColor: 0x49515e,
    topAccent: 0x8e95a0,
    accentHex: "#8E95A0",
  },
  {
    id: "dev-proxy",
    label: "dev-proxy",
    role: "Development reverse proxy · routes to main or backup",
    pos: [1.66, -0.02, 1.98],
    size: [1.22, 0.24, 0.56],
    layers: 1,
    baseColor: 0x121519,
    edgeColor: 0x6e7785,
    topAccent: 0x8e95a0,
    accentHex: "#8E95A0",
  },
];

const LINKS: Array<{
  from: string;
  to: string;
  color: number;
  pulseCount: number;
  speed: number;
  bidirectional?: boolean;
  dashed?: boolean;
}> = [
  { from: "infra", to: "prod-main", color: 0x2e5fb8, pulseCount: 1, speed: 0.2 },
  { from: "infra", to: "prod-backup", color: 0x223859, pulseCount: 0, speed: 0 },
  { from: "infra", to: "dev-backup", color: 0x22262c, pulseCount: 0, speed: 0 },
  { from: "infra", to: "dev-main", color: 0x2e5fb8, pulseCount: 1, speed: 0.18 },
  { from: "prod-proxy", to: "prod-main", color: 0x34b27b, pulseCount: 1, speed: 0.26, bidirectional: true },
  { from: "prod-proxy", to: "prod-backup", color: 0x2b6e52, pulseCount: 0, speed: 0, dashed: true },
  { from: "dev-proxy", to: "dev-main", color: 0x8e95a0, pulseCount: 1, speed: 0.22 },
  { from: "dev-proxy", to: "dev-backup", color: 0x343a44, pulseCount: 0, speed: 0, dashed: true },
];

interface HeroCluster3DProps {
  onHoverChange?: (cluster: HeroClusterInfo | null) => void;
  onSelectCluster?: (clusterId: string) => void;
}

export const HeroCluster3D: React.FC<HeroCluster3DProps> = ({
  onHoverChange,
  onSelectCluster,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const onHoverRef = useRef(onHoverChange);
  const onSelectRef = useRef(onSelectCluster);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    onHoverRef.current = onHoverChange;
  }, [onHoverChange]);

  useEffect(() => {
    onSelectRef.current = onSelectCluster;
  }, [onSelectCluster]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      // WebGL support is only known once the renderer is created
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setWebglFailed(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const frustumSize = 6.6;
    const aspect = width / height;

    const camera = new THREE.OrthographicCamera(
      (-frustumSize * aspect) / 2,
      (frustumSize * aspect) / 2,
      frustumSize / 2,
      -frustumSize / 2,
      0.1,
      50
    );
    camera.position.set(7.4, 6.2, 8.8);
    camera.lookAt(0, 0.02, -0.05);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    // Subtle matte studio lighting (no specular shine)
    const ambient = new THREE.AmbientLight(0xf2f4f7, 0.72);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.9);
    keyLight.position.set(6, 12, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x4c8dff, 0.32);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const root = new THREE.Group();
    root.position.set(0, 0.1, 0);
    scene.add(root);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Crisp hairline base schematic frame underneath all clusters
    const baseEdgesGeo = trackGeo(flatOutline(7.2, 5.8));
    const baseEdgesMat = trackMat(
      wideLineMaterial({ color: 0x22262c, transparent: true, opacity: 0.9 })
    );
    const baseEdges = new LineSegments2(baseEdgesGeo, baseEdgesMat);
    baseEdges.position.set(0, -0.44, -0.15);
    root.add(baseEdges);

    // Subtle cross-axis hairlines on base plane
    const crossMat = trackMat(
      new THREE.LineBasicMaterial({ color: 0x1c2026, transparent: true, opacity: 0.85 })
    );
    const hLineGeo = trackGeo(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-3.6, -0.42, -0.75),
        new THREE.Vector3(3.6, -0.42, -0.75),
      ])
    );
    root.add(new THREE.Line(hLineGeo, crossMat));
    const vLineGeo = trackGeo(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, -0.42, -3.05),
        new THREE.Vector3(0, -0.42, 2.75),
      ])
    );
    root.add(new THREE.Line(vLineGeo, crossMat));

    // Build matte anodized cluster slabs
    const hitMeshes: THREE.Mesh[] = [];
    const clusterVisuals = new Map<
      string,
      {
        group: THREE.Group;
        edgeMat: LineMaterial;
        baseEdgeColor: number;
        accentColor: number;
        pos: THREE.Vector3;
        topY: number;
        info: HeroClusterInfo;
      }
    >();

    for (const c of CLUSTERS) {
      const group = new THREE.Group();
      const [w, h, d] = c.size;
      const basePos = new THREE.Vector3(c.pos[0], c.pos[1], c.pos[2]);
      group.position.copy(basePos);

      // Stacked sub-plates give real physical depth without rounded gimmicks
      const plateHeight = h / c.layers;
      const seamGap = 0.04;
      const edgeMat = trackMat(
        wideLineMaterial({
          color: c.edgeColor,
          transparent: true,
          opacity: 0.9,
        })
      );

      for (let i = 0; i < c.layers; i++) {
        const yOffset = -0.36 + plateHeight / 2 + i * (plateHeight + seamGap);
        const plateGeo = trackGeo(new THREE.BoxGeometry(w, plateHeight, d));
        const plateMat = trackMat(
          surfaceMaterial({
            color: c.baseColor,
            roughness: 0.92,
            metalness: 0.08,
          })
        );
        const plate = new THREE.Mesh(plateGeo, plateMat);
        plate.position.y = yOffset;
        plate.userData.clusterId = c.id;
        group.add(plate);
        hitMeshes.push(plate);

        const edgeGeo = trackGeo(edgeGeometry(plateGeo));
        const edges = new LineSegments2(edgeGeo, edgeMat);
        edges.position.y = yOffset;
        group.add(edges);
      }

      const topY = -0.36 + c.layers * plateHeight + (c.layers - 1) * seamGap;

      // Crisp 1px top accent bar strip along front-facing top edge
      const barGeo = trackGeo(new THREE.BoxGeometry(w * 0.42, 0.025, 0.06));
      const barMat = trackMat(
        new THREE.MeshBasicMaterial({ color: c.topAccent })
      );
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.position.set(-w * 0.24, topY + 0.015, d * 0.42);
      group.add(bar);

      // Quiet pedestal footprint line anchored to base plane
      const footGeo = trackGeo(flatOutline(w + 0.14, d + 0.14));
      const footMat = trackMat(
        wideLineMaterial({ color: 0x22262c, transparent: true, opacity: 0.7 })
      );
      const foot = new LineSegments2(footGeo, footMat);
      foot.position.y = -0.43;
      group.add(foot);

      root.add(group);
      clusterVisuals.set(c.id, {
        group,
        edgeMat,
        baseEdgeColor: c.edgeColor,
        accentColor: c.topAccent,
        pos: basePos,
        topY,
        info: {
          id: c.id,
          label: c.label,
          role: c.role,
          accent: c.accentHex,
        },
      });
    }

    // Build right-angled orthogonal connection lines + signal pulses
    const pulses: Array<{
      mesh: THREE.Mesh;
      curve: THREE.CurvePath<THREE.Vector3>;
      t: number;
      speed: number;
      dir: 1 | -1;
    }> = [];

    const pulseGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.035, 0.11));

    for (const link of LINKS) {
      const a = clusterVisuals.get(link.from);
      const b = clusterVisuals.get(link.to);
      if (!a || !b) continue;

      const start = new THREE.Vector3(a.pos.x, -0.35, a.pos.z);
      const end = new THREE.Vector3(b.pos.x, -0.35, b.pos.z);
      const isCollinearX = Math.abs(start.x - end.x) < 0.01;
      const midZ = (start.z + end.z) * 0.5;
      const points = isCollinearX
        ? [start, end]
        : [
            start,
            new THREE.Vector3(start.x, -0.35, midZ),
            new THREE.Vector3(end.x, -0.35, midZ),
            end,
          ];

      const lineGeo = trackGeo(new LineGeometry().setFromPoints(points));
      const lineMat = link.dashed
        ? trackMat(
            wideLineMaterial({
              color: link.color,
              dashSize: 0.16,
              gapSize: 0.14,
              transparent: true,
              opacity: 0.6,
            })
          )
        : trackMat(
            wideLineMaterial({
              color: link.color,
              transparent: true,
              opacity: 0.68,
            })
          );
      const line = new Line2(lineGeo, lineMat);
      if (link.dashed) line.computeLineDistances();
      root.add(line);

      if (link.pulseCount > 0 && !prefersReducedMotion) {
        const path = new THREE.CurvePath<THREE.Vector3>();
        for (let i = 0; i < points.length - 1; i++) {
          path.add(new THREE.LineCurve3(points[i], points[i + 1]));
        }

        const pMat = trackMat(
          new THREE.MeshBasicMaterial({
            color: link.color === 0x343a44 ? 0x8e95a0 : link.color,
          })
        );
        const pulse = new THREE.Mesh(pulseGeo, pMat);
        root.add(pulse);
        pulses.push({
          mesh: pulse,
          curve: path,
          t: Math.random(),
          speed: link.speed,
          dir: 1,
        });

        if (link.bidirectional) {
          const retMat = trackMat(
            new THREE.MeshBasicMaterial({ color: 0x34b27b })
          );
          const retPulse = new THREE.Mesh(pulseGeo, retMat);
          root.add(retPulse);
          pulses.push({
            mesh: retPulse,
            curve: path,
            t: 0.5,
            speed: link.speed * 0.85,
            dir: -1,
          });
        }
      }
    }

    // Pointer tilt & raycast hover state
    const targetRot = { x: 0, y: 0 };
    const currentRot = { x: 0, y: 0 };
    const pointer = new THREE.Vector2(-99, -99);
    const raycaster = new THREE.Raycaster();
    let hoveredId: string | null = null;
    let isPointerInside = false;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(nx, ny);
      isPointerInside = true;
      targetRot.y = nx * 0.14;
      targetRot.x = -ny * 0.07;
    };

    const handlePointerLeave = () => {
      isPointerInside = false;
      targetRot.x = 0;
      targetRot.y = 0;
      if (hoveredId !== null) {
        const prev = clusterVisuals.get(hoveredId);
        if (prev) prev.edgeMat.color.setHex(prev.baseEdgeColor);
        hoveredId = null;
        onHoverRef.current?.(null);
      }
    };

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const ptr = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ptr, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData.clusterId as string | undefined;
        if (id) onSelectRef.current?.(id);
      }
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);
    renderer.domElement.addEventListener("click", handleClick);

    // Responsive sizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const cw = Math.max(entry.contentRect.width, 1);
        const ch = Math.max(entry.contentRect.height, 1);
        const nextAspect = cw / ch;
        const size = nextAspect < 1.15 ? 6.9 / Math.max(nextAspect, 0.72) : frustumSize;
        camera.left = (-size * nextAspect) / 2;
        camera.right = (size * nextAspect) / 2;
        camera.top = size / 2;
        camera.bottom = -size / 2;
        camera.updateProjectionMatrix();
        renderer.setSize(cw, ch);
        // Resizing clears the canvas, and no loop redraws it under reduced motion
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    // Pause render loop when scrolled off-screen
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReducedMotion) {
        currentRot.x += (targetRot.x - currentRot.x) * 0.08;
        currentRot.y += (targetRot.y - currentRot.y) * 0.08;
        root.rotation.x = currentRot.x;
        root.rotation.y = currentRot.y;

        for (const p of pulses) {
          p.t = (p.t + dt * p.speed * p.dir + 1) % 1;
          const pos = p.curve.getPointAt(p.t);
          p.mesh.position.copy(pos);
          p.mesh.position.y = -0.34;
        }
      }

      if (isPointerInside) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        const nextId =
          hits.length > 0
            ? (hits[0].object.userData.clusterId as string | undefined) ?? null
            : null;
        if (nextId !== hoveredId) {
          if (hoveredId) {
            const prev = clusterVisuals.get(hoveredId);
            if (prev) prev.edgeMat.color.setHex(prev.baseEdgeColor);
          }
          hoveredId = nextId;
          if (hoveredId) {
            const cur = clusterVisuals.get(hoveredId);
            if (cur) {
              cur.edgeMat.color.setHex(0x6ba3ff);
              renderer.domElement.style.cursor = "pointer";
              onHoverRef.current?.(cur.info);
            }
          } else {
            renderer.domElement.style.cursor = "default";
            onHoverRef.current?.(null);
          }
        }
      }

      renderer.render(scene, camera);

      if (isVisible && !prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !prefersReducedMotion && rafId === 0) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(renderFrame);
        } else if (!isVisible && rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Initial render
    renderer.render(scene, camera);
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerleave", handlePointerLeave);
      renderer.domElement.removeEventListener("click", handleClick);
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "0.75rem",
          color: "#8E95A0",
          padding: 16,
          textAlign: "center",
        }}
      >
        5 clusters · prod (main/backup) · dev (main/backup) · infra
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "100%", position: "relative" }}
      aria-label="Isometric 3D diagram of the 5 Kubernetes clusters and environment reverse proxies: infra, prod-main, prod-proxy, prod-backup, dev-main, dev-proxy, and dev-backup"
      role="img"
    />
  );
};
