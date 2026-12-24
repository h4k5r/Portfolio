"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import {
  edgeGeometry,
  fitLineWidth,
  flatOutline,
  surfaceMaterial,
  wideLineMaterial,
} from "@/components/three/wideLines";
import { CLUSTER_TOPOLOGIES, type ClusterTopologySpec } from "@/data/clusterTopologies";

interface ClusterThumbnail3DProps {
  slug: ClusterTopologySpec["slug"];
}

export const ClusterThumbnail3D: React.FC<ClusterThumbnail3DProps> = ({
  slug,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const topology = CLUSTER_TOPOLOGIES[slug];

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
    const aspect = width / height;
    const diag = Math.hypot(topology.baseSize[0], topology.baseSize[1]);
    const computeFrustum = (viewAspect: number) =>
      Math.max(diag * 0.7 + 0.85, (diag * 1.02) / Math.max(viewAspect, 0.5));
    const initialFrustum = computeFrustum(aspect);

    const camera = new THREE.OrthographicCamera(
      (-initialFrustum * aspect) / 2,
      (initialFrustum * aspect) / 2,
      initialFrustum / 2,
      -initialFrustum / 2,
      0.1,
      50
    );
    camera.position.set(...topology.cameraPos);
    camera.lookAt(...topology.cameraTarget);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xf2f4f7, 0.72));
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.9);
    keyLight.position.set(6, 12, 8);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x4c8dff, 0.34);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const root = new THREE.Group();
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

    if (topology.zones && topology.zones.length > 0) {
      for (const z of topology.zones) {
        const [zw, zd] = z.size;
        const [zx, zz] = z.center;
        const plateGeo = trackGeo(new THREE.BoxGeometry(zw, 0.025, zd));
        const plateMat = trackMat(
          surfaceMaterial({
            color: z.fillColor,
            roughness: 0.96,
            metalness: 0.04,
          })
        );
        const plate = new THREE.Mesh(plateGeo, plateMat);
        plate.position.set(zx, -0.45, zz);
        root.add(plate);

        const edgesGeo = trackGeo(flatOutline(zw, zd));
        const edgeMat = trackMat(
          wideLineMaterial({
            color: z.color,
            transparent: true,
            opacity: 0.6,
          })
        );
        const frame = new LineSegments2(edgesGeo, edgeMat);
        frame.position.set(zx, -0.436, zz);
        root.add(frame);
      }
    } else {
      const [bw, bd] = topology.baseSize;
      const baseCenterZ = topology.cameraTarget[2];
      const baseEdgesGeo = trackGeo(flatOutline(bw, bd));
      const baseMat = trackMat(
        wideLineMaterial({ color: 0x22262c, transparent: true, opacity: 0.9 })
      );
      const baseFrame = new LineSegments2(baseEdgesGeo, baseMat);
      baseFrame.position.set(0, -0.44, baseCenterZ);
      root.add(baseFrame);
    }

    const positions = new Map<string, THREE.Vector3>();

    for (const c of topology.clusters) {
      const group = new THREE.Group();
      const [w, h, d] = c.size;
      const posVec = new THREE.Vector3(...c.pos);
      group.position.copy(posVec);
      positions.set(c.id, posVec);

      const plateHeight = h / c.layers;
      const seamGap = 0.04;
      const edgeMat = trackMat(
        wideLineMaterial({
          color: c.edgeColor,
          transparent: true,
          opacity: 0.92,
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
        group.add(plate);

        const edgeGeo = trackGeo(edgeGeometry(plateGeo));
        const edges = new LineSegments2(edgeGeo, edgeMat);
        edges.position.y = yOffset;
        group.add(edges);
      }

      const topY = -0.36 + c.layers * plateHeight + (c.layers - 1) * seamGap;
      const barGeo = trackGeo(new THREE.BoxGeometry(w * 0.42, 0.025, 0.06));
      const barMat = trackMat(new THREE.MeshBasicMaterial({ color: c.topAccent }));
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.position.set(-w * 0.22, topY + 0.015, d * 0.42);
      group.add(bar);

      root.add(group);
    }

    const pulses: Array<{
      mesh: THREE.Mesh;
      curve: THREE.CurvePath<THREE.Vector3>;
      t: number;
      speed: number;
      dir: 1 | -1;
    }> = [];
    const pulseGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.035, 0.11));

    for (const link of topology.links) {
      const a = positions.get(link.from);
      const b = positions.get(link.to);
      if (!a || !b) continue;

      const start = new THREE.Vector3(a.x, -0.35, a.z);
      const end = new THREE.Vector3(b.x, -0.35, b.z);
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
              opacity: 0.62,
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
      }
    }

    const targetRot = { x: 0, y: 0 };
    const currentRot = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetRot.y = nx * 0.22;
      targetRot.x = -ny * 0.1;
    };

    const handlePointerLeave = () => {
      targetRot.x = 0;
      targetRot.y = 0;
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const cw = Math.max(entry.contentRect.width, 1);
        const ch = Math.max(entry.contentRect.height, 1);
        const nextAspect = cw / ch;
        const size = computeFrustum(nextAspect);
        camera.left = (-size * nextAspect) / 2;
        camera.right = (size * nextAspect) / 2;
        camera.top = size / 2;
        camera.bottom = -size / 2;
        camera.updateProjectionMatrix();
        renderer.setSize(cw, ch);
        fitLineWidth(materials, cw);
        // Resizing clears the canvas, and no loop redraws it under reduced motion
        renderer.render(scene, camera);
      }
    });
    resizeObserver.observe(container);

    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReducedMotion) {
        currentRot.x += (targetRot.x - currentRot.x) * 0.09;
        currentRot.y += (targetRot.y - currentRot.y) * 0.09;
        root.rotation.x = currentRot.x;
        root.rotation.y = currentRot.y;

        for (const p of pulses) {
          p.t = (p.t + dt * p.speed * p.dir + 1) % 1;
          const pos = p.curve.getPointAt(p.t);
          p.mesh.position.copy(pos);
          p.mesh.position.y = -0.34;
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
  }, [slug]);

  if (webglFailed) return null;

  return (
    <div
      ref={containerRef}
      style={{ width: "100%", height: "100%", position: "relative" }}
      aria-hidden="true"
    />
  );
};
