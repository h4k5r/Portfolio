"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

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
    pos: [0, 0.28, -1.75],
    size: [2.25, 0.56, 1.3],
    layers: 3,
    baseColor: 0x16191d,
    edgeColor: 0x4c8dff,
    topAccent: 0x4c8dff,
    accentHex: "#4C8DFF",
  },
  {
    id: "prod-main",
    label: "prod-main",
    role: "Production workload · primary",
    pos: [-1.7, 0, 0.72],
    size: [1.55, 0.44, 1.2],
    layers: 2,
    baseColor: 0x121519,
    edgeColor: 0x34b27b,
    topAccent: 0x34b27b,
    accentHex: "#34B27B",
  },
  {
    id: "prod-backup",
    label: "prod-backup",
    role: "Production workload · backup",
    pos: [-0.25, -0.06, 1.95],
    size: [1.35, 0.36, 1.05],
    layers: 2,
    baseColor: 0x111418,
    edgeColor: 0x2b6e52,
    topAccent: 0x34b27b,
    accentHex: "#34B27B",
  },
  {
    id: "dev-main",
    label: "dev-main",
    role: "Development workload · primary",
    pos: [1.62, -0.02, 0.58],
    size: [1.4, 0.38, 1.08],
    layers: 2,
    baseColor: 0x121519,
    edgeColor: 0x49515e,
    topAccent: 0x8e95a0,
    accentHex: "#8E95A0",
  },
  {
    id: "dev-backup",
    label: "dev-backup",
    role: "Development workload · backup",
    pos: [1.7, -0.08, 1.88],
    size: [1.22, 0.32, 0.94],
    layers: 1,
    baseColor: 0x101215,
    edgeColor: 0x343a44,
    topAccent: 0x626a77,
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
}> = [
  { from: "infra", to: "prod-main", color: 0x4c8dff, pulseCount: 1, speed: 0.24, bidirectional: true },
  { from: "infra", to: "prod-backup", color: 0x2e5fb8, pulseCount: 1, speed: 0.18 },
  { from: "infra", to: "dev-main", color: 0x4c8dff, pulseCount: 1, speed: 0.21 },
  { from: "infra", to: "dev-backup", color: 0x343a44, pulseCount: 1, speed: 0.16 },
  { from: "prod-main", to: "prod-backup", color: 0x34b27b, pulseCount: 1, speed: 0.14 },
  { from: "dev-main", to: "dev-backup", color: 0x49515e, pulseCount: 0, speed: 0 },
];

interface HeroCluster3DProps {
  onHoverChange?: (cluster: HeroClusterInfo | null) => void;
}

export const HeroCluster3D: React.FC<HeroCluster3DProps> = ({
  onHoverChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const onHoverRef = useRef(onHoverChange);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    onHoverRef.current = onHoverChange;
  }, [onHoverChange]);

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
      setWebglFailed(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const frustumSize = 6.2;
    const aspect = width / height;

    const camera = new THREE.OrthographicCamera(
      (-frustumSize * aspect) / 2,
      (frustumSize * aspect) / 2,
      frustumSize / 2,
      -frustumSize / 2,
      0.1,
      50
    );
    camera.position.set(6.8, 5.9, 7.6);
    camera.lookAt(0, 0.05, 0.25);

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
    const baseFrameGeo = trackGeo(new THREE.BoxGeometry(6.1, 0.04, 5.6));
    const baseEdgesGeo = trackGeo(new THREE.EdgesGeometry(baseFrameGeo));
    const baseEdgesMat = trackMat(
      new THREE.LineBasicMaterial({ color: 0x22262c, transparent: true, opacity: 0.9 })
    );
    const baseEdges = new THREE.LineSegments(baseEdgesGeo, baseEdgesMat);
    baseEdges.position.set(0, -0.44, 0.12);
    root.add(baseEdges);

    // Subtle cross-axis hairlines on base plane
    const crossMat = trackMat(
      new THREE.LineBasicMaterial({ color: 0x1c2026, transparent: true, opacity: 0.85 })
    );
    const hLineGeo = trackGeo(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-3.05, -0.42, -0.42),
        new THREE.Vector3(3.05, -0.42, -0.42),
      ])
    );
    root.add(new THREE.Line(hLineGeo, crossMat));
    const vLineGeo = trackGeo(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0.75, -0.42, -2.68),
        new THREE.Vector3(0.75, -0.42, 2.92),
      ])
    );
    root.add(new THREE.Line(vLineGeo, crossMat));

    // Build matte anodized cluster slabs
    const hitMeshes: THREE.Mesh[] = [];
    const clusterVisuals = new Map<
      string,
      {
        group: THREE.Group;
        edgeMat: THREE.LineBasicMaterial;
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
        new THREE.LineBasicMaterial({
          color: c.edgeColor,
          transparent: true,
          opacity: 0.9,
        })
      );

      for (let i = 0; i < c.layers; i++) {
        const yOffset = -0.36 + plateHeight / 2 + i * (plateHeight + seamGap);
        const plateGeo = trackGeo(new THREE.BoxGeometry(w, plateHeight, d));
        const plateMat = trackMat(
          new THREE.MeshStandardMaterial({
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

        const edgeGeo = trackGeo(new THREE.EdgesGeometry(plateGeo));
        const edges = new THREE.LineSegments(edgeGeo, edgeMat);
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
      const footBoxGeo = trackGeo(new THREE.BoxGeometry(w + 0.14, 0.01, d + 0.14));
      const footGeo = trackGeo(new THREE.EdgesGeometry(footBoxGeo));
      const footMat = trackMat(
        new THREE.LineBasicMaterial({ color: 0x22262c, transparent: true, opacity: 0.7 })
      );
      const foot = new THREE.LineSegments(footGeo, footMat);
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
      const midZ = (start.z + end.z) * 0.5;
      const p1 = new THREE.Vector3(start.x, -0.35, midZ);
      const p2 = new THREE.Vector3(end.x, -0.35, midZ);

      const lineGeo = trackGeo(
        new THREE.BufferGeometry().setFromPoints([start, p1, p2, end])
      );
      const lineMat = trackMat(
        new THREE.LineBasicMaterial({
          color: link.color,
          transparent: true,
          opacity: 0.58,
        })
      );
      root.add(new THREE.Line(lineGeo, lineMat));

      if (link.pulseCount > 0 && !prefersReducedMotion) {
        const path = new THREE.CurvePath<THREE.Vector3>();
        path.add(new THREE.LineCurve3(start, p1));
        path.add(new THREE.LineCurve3(p1, p2));
        path.add(new THREE.LineCurve3(p2, end));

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

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);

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
              onHoverRef.current?.(cur.info);
            }
          } else {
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
      aria-label="Isometric 3D diagram of the 5 Kubernetes clusters: infra, prod-main, prod-backup, dev-main, and dev-backup"
      role="img"
    />
  );
};
