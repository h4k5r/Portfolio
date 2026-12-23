"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { ClusterTopologySpec } from "@/data/clusterTopologies";

export interface SelectedNodeInfo {
  nodeId: string;
  clusterId: string;
  label: string;
  kind:
    | "lb"
    | "cp"
    | "worker"
    | "microk8s"
    | "proxy"
    | "users"
    | "devs"
    | "external-s3"
    | "external-db";
  role: string;
  sizeClass: string;
  stack: string[];
  description: string;
}

export interface HoveredBlockTooltip {
  clusterId: string;
  label: string;
  role: string;
  accentHex: string;
  x: number;
  y: number;
  stageW: number;
  stageH: number;
}

interface ClusterExplorerSceneProps {
  topology: ClusterTopologySpec;
  selectedClusterId: string | null;
  selectedNodeId: string | null;
  killedClusters?: string[];
  resetCounter: number;
  onSelectCluster: (clusterId: string) => void;
  onSelectNode: (node: SelectedNodeInfo | null) => void;
  onHoverTooltip?: (tooltip: HoveredBlockTooltip | null) => void;
}

const buildNodeInfo = (
  clusterId: string,
  kind: SelectedNodeInfo["kind"],
  index: number,
  total: number,
  slug: ClusterTopologySpec["slug"]
): SelectedNodeInfo => {
  const num = String(index + 1).padStart(2, "0");
  const isMesh = slug === "ha-cluster-evaluation";
  switch (kind) {
    case "lb":
      return index === 0
        ? {
            nodeId: `${clusterId}:lb-${num}`,
            clusterId,
            label: `lb-${num}`,
            kind,
            role: "Control plane load balancer",
            sizeClass: "Small edge node",
            stack: ["Load balancer", "API server traffic", "Kubeadm"],
            description: `Control plane load balancer inside ${clusterId}, distributing API requests across all 3 control plane nodes.`,
          }
        : {
            nodeId: `${clusterId}:lb-${num}`,
            clusterId,
            label: `lb-${num}`,
            kind,
            role: "Worker load balancer",
            sizeClass: "Small edge node",
            stack: ["Load balancer", "Ingress / workload traffic", "Kubeadm"],
            description: `Worker load balancer inside ${clusterId}, routing workload traffic across all worker nodes.`,
          };
    case "cp":
      return {
        nodeId: `${clusterId}:cp-${num}`,
        clusterId,
        label: `cp-${num}`,
        kind,
        role: "Control plane node",
        sizeClass: "Small node",
        stack: isMesh ? ["Kubeadm", "Cilium Cluster Mesh"] : ["Kubeadm", "Cilium"],
        description: `Control plane node ${index + 1} of ${total} inside ${clusterId} forming the 3-node quorum.`,
      };
    case "worker":
      return {
        nodeId: `${clusterId}:worker-${num}`,
        clusterId,
        label: `worker-${num}`,
        kind,
        role: "Worker node",
        sizeClass: "Large node",
        stack: isMesh
          ? ["Kubeadm", "Cilium Cluster Mesh", "RabbitMQ / KeyDB"]
          : clusterId === "infra"
          ? ["Kubeadm", "Cilium", "Longhorn", "ArgoCD / LGTM / Vault / ARC"]
          : ["Kubeadm", "Cilium", "Longhorn"],
        description: isMesh
          ? `Large worker node ${index + 1} of ${total} inside ${clusterId}, running meshed workloads and replicated stateful operators.`
          : `Large worker node ${index + 1} of ${total} inside ${clusterId}, running scheduled workloads and Longhorn distributed block storage.`,
      };
    case "microk8s":
      return {
        nodeId: `${clusterId}:microk8s-01`,
        clusterId,
        label: "microk8s-01",
        kind,
        role: "Backup single-node cluster",
        sizeClass: "Giant single node",
        stack: ["MicroK8s"],
        description: `Single giant MicroK8s node serving as the standby failover cluster for ${clusterId}.`,
      };
    case "proxy":
      return clusterId === "dns-rr"
        ? {
            nodeId: `${clusterId}:dns-01`,
            clusterId,
            label: "dns-rr",
            kind,
            role: "DNS round-robin",
            sizeClass: "Logical DNS layer",
            stack: ["DNS round-robin", "Active health checks", "Per-cluster HAProxy"],
            description:
              "DNS round-robin distributes client resolution across OpenStack, Proxmox, and Hyper-V clusters without a single central load balancer.",
          }
        : {
            nodeId: `${clusterId}:proxy-01`,
            clusterId,
            label: clusterId,
            kind,
            role: "Reverse proxy",
            sizeClass: "Gateway node",
            stack: ["Reverse proxy"],
            description: `Routes incoming environment traffic to either the main (active) or backup (standby) cluster.`,
          };
    case "users":
      return {
        nodeId: `${clusterId}:client-01`,
        clusterId,
        label: "users",
        kind,
        role: isMesh ? "Incoming client traffic" : "End users (Prod only)",
        sizeClass: "Villager · Users",
        stack: isMesh ? ["Client traffic"] : ["Prod access only"],
        description: isMesh
          ? "External users whose requests resolve via DNS round-robin across OpenStack, Proxmox, and Hyper-V."
          : "External end users (Minecraft Villager). Access is restricted strictly to Prod via prod-proxy.",
      };
    case "devs":
      return {
        nodeId: `${clusterId}:dev-01`,
        clusterId,
        label: "devs",
        kind,
        role: "Developers (Dev & Infra)",
        sizeClass: "Steve · Devs",
        stack: ["Dev access", "Infra access"],
        description:
          "Internal developers and platform engineers (Minecraft Steve) with access to Dev (via dev-proxy) and the shared Infra cluster.",
      };
    case "external-s3":
      return {
        nodeId: `${clusterId}:tray-${num}`,
        clusterId,
        label: `s3-tier-${num}`,
        kind,
        role: "External S3 object storage",
        sizeClass: "External storage block",
        stack: ["S3 object storage"],
        description: `Part of the external S3 object storage tier sitting outside the Kubernetes clusters.`,
      };
    case "external-db":
      return {
        nodeId: `${clusterId}:db-${num}`,
        clusterId,
        label: `db-unit-${num}`,
        kind,
        role: "External database unit",
        sizeClass: "External database block",
        stack: ["External databases", "SQL"],
        description: `External database unit hosted outside the Kubernetes clusters.`,
      };
  }
};

export const ClusterExplorerScene: React.FC<ClusterExplorerSceneProps> = ({
  topology,
  selectedClusterId,
  selectedNodeId,
  killedClusters = [],
  resetCounter,
  onSelectCluster,
  onSelectNode,
  onHoverTooltip,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedClusterRef = useRef<string | null>(selectedClusterId);
  const selectedNodeRef = useRef<string | null>(selectedNodeId);
  const killedRef = useRef<Set<string>>(new Set(killedClusters));
  const onSelectClusterRef = useRef(onSelectCluster);
  const onSelectNodeRef = useRef(onSelectNode);
  const onHoverRef = useRef(onHoverTooltip);
  const centerTargetRef = useRef(new THREE.Vector3(...topology.cameraTarget));
  const focusGoalRef = useRef<{
    pos: THREE.Vector3;
    active: boolean;
  }>({
    pos: new THREE.Vector3(...topology.cameraPos),
    active: false,
  });
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    centerTargetRef.current.set(...topology.cameraTarget);
  }, [topology.cameraTarget]);

  useEffect(() => {
    selectedClusterRef.current = selectedClusterId;
    selectedNodeRef.current = selectedNodeId;
  }, [selectedClusterId, selectedNodeId]);

  useEffect(() => {
    killedRef.current = new Set(killedClusters);
  }, [killedClusters]);

  useEffect(() => {
    if (resetCounter === 0) return;
    focusGoalRef.current = {
      pos: new THREE.Vector3(...topology.cameraPos),
      active: true,
    };
  }, [resetCounter, topology]);

  useEffect(() => {
    onSelectClusterRef.current = onSelectCluster;
  }, [onSelectCluster]);

  useEffect(() => {
    onSelectNodeRef.current = onSelectNode;
  }, [onSelectNode]);

  useEffect(() => {
    onHoverRef.current = onHoverTooltip;
  }, [onHoverTooltip]);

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
    const aspect = width / height;
    const diag = Math.hypot(topology.baseSize[0], topology.baseSize[1]);
    const computeFrustum = (viewAspect: number) => {
      const requiredWidth = diag * 1.08;
      const requiredHeight = diag * 0.74 + 1.6;
      return Math.max(requiredHeight, requiredWidth / Math.max(viewAspect, 0.5));
    };
    const initialFrustum = computeFrustum(aspect);

    const camera = new THREE.OrthographicCamera(
      (-initialFrustum * aspect) / 2,
      (initialFrustum * aspect) / 2,
      initialFrustum / 2,
      -initialFrustum / 2,
      0.1,
      80
    );
    camera.position.set(...topology.cameraPos);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.cursor = "grab";
    renderer.domElement.style.touchAction = "none";
    container.appendChild(renderer.domElement);

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...topology.cameraTarget);
    controls.enableZoom = true;
    controls.minZoom = 0.65;
    controls.maxZoom = 3.2;
    controls.zoomSpeed = 0.85;
    controls.enablePan = true;
    controls.screenSpacePanning = false;
    controls.panSpeed = 0.9;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.44;
    controls.rotateSpeed = 0.6;
    controls.update();

    const handleControlStart = () => {
      focusGoalRef.current.active = false;
      renderer.domElement.style.cursor = "grabbing";
    };
    const handleControlEnd = () => {
      renderer.domElement.style.cursor = "grab";
    };
    controls.addEventListener("start", handleControlStart);
    controls.addEventListener("end", handleControlEnd);

    scene.add(new THREE.AmbientLight(0xf2f4f7, 0.74));
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.94);
    keyLight.position.set(10, 18, 12);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x4c8dff, 0.36);
    rimLight.position.set(-10, 7, -9);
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

    // Separate zone planes (Infra / Prod / Dev) when defined, else single base frame
    const zoneVisuals: Array<{
      id: string;
      edgeMat: THREE.LineBasicMaterial;
      baseColor: number;
    }> = [];

    if (topology.zones && topology.zones.length > 0) {
      for (const z of topology.zones) {
        const [zw, zd] = z.size;
        const [zx, zz] = z.center;
        const plateGeo = trackGeo(new THREE.BoxGeometry(zw, 0.025, zd));
        const plateMat = trackMat(
          new THREE.MeshStandardMaterial({
            color: z.fillColor,
            roughness: 0.96,
            metalness: 0.04,
          })
        );
        const plate = new THREE.Mesh(plateGeo, plateMat);
        plate.position.set(zx, -0.45, zz);
        root.add(plate);

        const edgesGeo = trackGeo(new THREE.EdgesGeometry(plateGeo));
        const edgeMat = trackMat(
          new THREE.LineBasicMaterial({
            color: z.color,
            transparent: true,
            opacity: 0.58,
          })
        );
        const frame = new THREE.LineSegments(edgesGeo, edgeMat);
        frame.position.set(zx, -0.445, zz);
        root.add(frame);

        // Subtle internal crosshair inside each zone plane
        const zGridMat = trackMat(
          new THREE.LineBasicMaterial({
            color: z.color,
            transparent: true,
            opacity: 0.14,
          })
        );
        const hLine = trackGeo(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(zx - zw / 2, -0.432, zz),
            new THREE.Vector3(zx + zw / 2, -0.432, zz),
          ])
        );
        root.add(new THREE.Line(hLine, zGridMat));
        const vLine = trackGeo(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(zx, -0.432, zz - zd / 2),
            new THREE.Vector3(zx, -0.432, zz + zd / 2),
          ])
        );
        root.add(new THREE.Line(vLine, zGridMat));

        zoneVisuals.push({ id: z.id, edgeMat, baseColor: z.color });
      }
    } else {
      const [bw, bd] = topology.baseSize;
      const baseCenterZ = topology.cameraTarget[2];
      const baseBox = trackGeo(new THREE.BoxGeometry(bw, 0.02, bd));
      const baseEdgesGeo = trackGeo(new THREE.EdgesGeometry(baseBox));
      const baseMat = trackMat(
        new THREE.LineBasicMaterial({ color: 0x22262c, transparent: true, opacity: 0.95 })
      );
      const baseFrame = new THREE.LineSegments(baseEdgesGeo, baseMat);
      baseFrame.position.set(0, -0.44, baseCenterZ);
      root.add(baseFrame);

      // Subtle internal coordinate grid
      const gridMat = trackMat(
        new THREE.LineBasicMaterial({ color: 0x16191d, transparent: true, opacity: 0.95 })
      );
      for (let i = -2; i <= 2; i++) {
        const gz = baseCenterZ + (i * bd) / 6;
        const gLine = trackGeo(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-bw / 2, -0.43, gz),
            new THREE.Vector3(bw / 2, -0.43, gz),
          ])
        );
        root.add(new THREE.Line(gLine, gridMat));
        const gx = (i * bw) / 6;
        const vLine = trackGeo(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(gx, -0.43, baseCenterZ - bd / 2),
            new THREE.Vector3(gx, -0.43, baseCenterZ + bd / 2),
          ])
        );
        root.add(new THREE.Line(vLine, gridMat));
      }
    }

    const hitMeshes: THREE.Mesh[] = [];
    const clusterVisuals = new Map<
      string,
      {
        edgeMat: THREE.LineBasicMaterial | THREE.LineDashedMaterial;
        baseEdgeColor: number;
        pos: THREE.Vector3;
        size: [number, number, number];
      }
    >();
    const nodeVisuals: Array<{
      nodeId: string;
      clusterId: string;
      meshMat: THREE.MeshStandardMaterial;
      edgeMat: THREE.LineBasicMaterial;
      baseFill: number;
      baseEdge: number;
      info: SelectedNodeInfo;
    }> = [];

    const addNodeBox = (
      group: THREE.Group,
      clusterId: string,
      w: number,
      h: number,
      d: number,
      x: number,
      yBottom: number,
      z: number,
      fillHex: number,
      edgeHex: number,
      info?: SelectedNodeInfo
    ) => {
      const geo = trackGeo(new THREE.BoxGeometry(w, h, d));
      const mat = trackMat(
        new THREE.MeshStandardMaterial({
          color: fillHex,
          roughness: 0.88,
          metalness: 0.1,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, yBottom + h / 2, z);
      mesh.userData = info
        ? { clusterId, nodeId: info.nodeId, nodeInfo: info }
        : { clusterId };
      group.add(mesh);
      hitMeshes.push(mesh);

      const eMat = trackMat(
        new THREE.LineBasicMaterial({
          color: edgeHex,
          transparent: true,
          opacity: 0.92,
        })
      );
      const eGeo = trackGeo(new THREE.EdgesGeometry(geo));
      const edges = new THREE.LineSegments(eGeo, eMat);
      edges.position.copy(mesh.position);
      group.add(edges);

      if (info) {
        nodeVisuals.push({
          nodeId: info.nodeId,
          clusterId,
          meshMat: mat,
          edgeMat: eMat,
          baseFill: fillHex,
          baseEdge: edgeHex,
          info,
        });
      }
    };

    const distributeRow = (count: number, totalSpan: number, gap: number) => {
      const itemW = (totalSpan - gap * (count - 1)) / count;
      const startX = -totalSpan / 2 + itemW / 2;
      return Array.from({ length: count }, (_, i) => startX + i * (itemW + gap)).map(
        (x) => ({ x, w: itemW })
      );
    };

    for (const c of topology.clusters) {
      const group = new THREE.Group();
      const [w, h, d] = c.size;
      const posVec = new THREE.Vector3(...c.pos);
      group.position.copy(posVec);

      const padEdgeMat = trackMat(
        new THREE.LineBasicMaterial({
          color: c.edgeColor,
          transparent: true,
          opacity: 0.88,
        })
      );

      // Cluster perimeter pad (dashed for external dependencies)
      const padBox = trackGeo(new THREE.BoxGeometry(w, 0.04, d));
      const padGeo = trackGeo(new THREE.EdgesGeometry(padBox));
      const padLineMat = c.external
        ? trackMat(
            new THREE.LineDashedMaterial({
              color: c.edgeColor,
              dashSize: 0.16,
              gapSize: 0.12,
              transparent: true,
              opacity: 0.9,
            })
          )
        : padEdgeMat;
      const padFrame = new THREE.LineSegments(padGeo, padLineMat);
      padFrame.position.y = -0.4;
      if (c.external) padFrame.computeLineDistances();
      group.add(padFrame);

      // Floor hit area (clicking empty space on pad selects the parent cluster)
      const floorGeo = trackGeo(new THREE.BoxGeometry(w, 0.02, d));
      const floorMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: c.external ? 0x0e1013 : 0x101215,
          roughness: 0.95,
          metalness: 0.04,
        })
      );
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.position.y = -0.415;
      floor.userData = { clusterId: c.id };
      group.add(floor);
      hitMeshes.push(floor);

      const innerW = w - 0.56;
      const baseY = -0.39;

      if (c.layout?.kind === "kubeadm") {
        const hasLb = c.layout.lb > 0;
        // Row 1 (front): Load Balancers (compact flat slabs, when present)
        if (hasLb) {
          const lbSlots = distributeRow(c.layout.lb, innerW * 0.68, 0.34);
          const lbZ = d * 0.35;
          lbSlots.forEach((s, idx) => {
            const info = buildNodeInfo(c.id, "lb", idx, lbSlots.length, topology.slug);
            addNodeBox(
              group,
              c.id,
              Math.min(s.w, 0.68),
              0.18,
              0.44,
              s.x,
              baseY,
              lbZ,
              0x16191d,
              c.edgeColor,
              info
            );
          });
        }

        // Row 2 (mid/front): Control Plane (3 small nodes)
        const cpSlots = distributeRow(c.layout.cp, innerW * 0.88, 0.28);
        const cpZ = hasLb ? 0.04 : d * 0.24;
        cpSlots.forEach((s, idx) => {
          const info = buildNodeInfo(c.id, "cp", idx, cpSlots.length, topology.slug);
          addNodeBox(
            group,
            c.id,
            Math.min(s.w, 0.64),
            0.32,
            0.52,
            s.x,
            baseY,
            cpZ,
            0x14181e,
            c.edgeColor,
            info
          );
        });

        // Row 3 (rear): Workers (3 or 5 large tall nodes)
        const wSlots = distributeRow(c.layout.worker, innerW, 0.22);
        const wZ = hasLb ? -d * 0.31 : -d * 0.24;
        wSlots.forEach((s, idx) => {
          const info = buildNodeInfo(c.id, "worker", idx, wSlots.length, topology.slug);
          addNodeBox(
            group,
            c.id,
            s.w,
            0.56,
            0.76,
            s.x,
            baseY,
            wZ,
            0x1a1f26,
            c.edgeColor,
            info
          );
          const capGeo = trackGeo(new THREE.BoxGeometry(s.w * 0.62, 0.025, 0.06));
          const capMat = trackMat(new THREE.MeshBasicMaterial({ color: c.topAccent }));
          const cap = new THREE.Mesh(capGeo, capMat);
          cap.position.set(s.x, baseY + 0.575, wZ + 0.28);
          group.add(cap);
        });

        // Internal cluster connectivity wires (LB1 -> CP, LB2 -> Workers, CP <-> Workers)
        const wireY = baseY + 0.015;
        const addWire = (pts: THREE.Vector3[], color: number, opacity = 0.72) => {
          const geo = trackGeo(new THREE.BufferGeometry().setFromPoints(pts));
          const mat = trackMat(
            new THREE.LineBasicMaterial({ color, transparent: true, opacity })
          );
          group.add(new THREE.Line(geo, mat));
        };

        const cpHalfD = 0.52 / 2;
        const wHalfD = 0.76 / 2;
        const lbHalfD = 0.44 / 2;
        const lbHalfW = (innerW * 0.68 - 0.34) / 4; // half width approx

        // 1) Control plane <-> Workers internal bus
        const cpBackZ = cpZ - cpHalfD;
        const wFrontZ = wZ + wHalfD;
        const cpWorkerBusZ = (cpBackZ + wFrontZ) * 0.5 - 0.06;
        const allBusX = [
          ...cpSlots.map((s) => s.x),
          ...wSlots.map((s) => s.x),
        ];
        addWire(
          [
            new THREE.Vector3(Math.min(...allBusX), wireY, cpWorkerBusZ),
            new THREE.Vector3(Math.max(...allBusX), wireY, cpWorkerBusZ),
          ],
          c.edgeColor,
          0.48
        );
        for (const cp of cpSlots) {
          addWire(
            [
              new THREE.Vector3(cp.x, wireY, cpBackZ),
              new THREE.Vector3(cp.x, wireY, cpWorkerBusZ),
            ],
            c.edgeColor,
            0.48
          );
        }
        for (const wk of wSlots) {
          addWire(
            [
              new THREE.Vector3(wk.x, wireY, cpWorkerBusZ),
              new THREE.Vector3(wk.x, wireY, wFrontZ),
            ],
            c.edgeColor,
            0.48
          );
        }

        if (hasLb) {
          const lbSlots = distributeRow(c.layout.lb, innerW * 0.68, 0.34);
          const lbZ = d * 0.35;
          const cpFrontZ = cpZ + cpHalfD;

          // 2) LB-01 -> all 3 Control Plane nodes
          if (lbSlots[0]) {
            const lb1 = lbSlots[0];
            const lb1FrontZ = lbZ - lbHalfD;
            const lb1BusZ = (lb1FrontZ + cpFrontZ) * 0.5;
            const cpXs = cpSlots.map((s) => s.x);
            addWire(
              [
                new THREE.Vector3(lb1.x, wireY, lb1FrontZ),
                new THREE.Vector3(lb1.x, wireY, lb1BusZ),
              ],
              c.edgeColor,
              0.85
            );
            addWire(
              [
                new THREE.Vector3(Math.min(...cpXs, lb1.x), wireY, lb1BusZ),
                new THREE.Vector3(Math.max(...cpXs, lb1.x), wireY, lb1BusZ),
              ],
              c.edgeColor,
              0.85
            );
            for (const cp of cpSlots) {
              addWire(
                [
                  new THREE.Vector3(cp.x, wireY, lb1BusZ),
                  new THREE.Vector3(cp.x, wireY, cpFrontZ),
                ],
                c.edgeColor,
                0.85
              );
            }
          }

          // 3) LB-02 -> all Worker nodes via clean right-side margin bus
          if (lbSlots[1]) {
            const lb2 = lbSlots[1];
            const rightGutterX = w / 2 - 0.14;
            const workerLbBusZ = cpWorkerBusZ + 0.15;
            const lb2ActualHalfW = Math.min(lb2.w, 0.68) / 2 || lbHalfW;
            const wXs = wSlots.map((s) => s.x);
            addWire(
              [
                new THREE.Vector3(lb2.x + lb2ActualHalfW, wireY, lbZ),
                new THREE.Vector3(rightGutterX, wireY, lbZ),
                new THREE.Vector3(rightGutterX, wireY, workerLbBusZ),
                new THREE.Vector3(Math.min(...wXs), wireY, workerLbBusZ),
              ],
              c.edgeColor,
              0.78
            );
            for (const wk of wSlots) {
              addWire(
                [
                  new THREE.Vector3(wk.x, wireY, workerLbBusZ),
                  new THREE.Vector3(wk.x, wireY, wFrontZ),
                ],
                c.edgeColor,
                0.78
              );
            }
          }
        }
      } else if (c.layout?.kind === "microk8s") {
        const monoW = w - 0.5;
        const monoD = d - 0.56;
        const monoH = 0.78;
        const info = buildNodeInfo(c.id, "microk8s", 0, 1, topology.slug);
        addNodeBox(
          group,
          c.id,
          monoW,
          monoH,
          monoD,
          0,
          baseY,
          0,
          0x161a20,
          c.edgeColor,
          info
        );
        for (const sy of [baseY + monoH * 0.34, baseY + monoH * 0.67]) {
          const seamBox = trackGeo(new THREE.BoxGeometry(monoW + 0.01, 0.012, monoD + 0.01));
          const seamGeo = trackGeo(new THREE.EdgesGeometry(seamBox));
          const seam = new THREE.LineSegments(seamGeo, padEdgeMat);
          seam.position.set(0, sy, 0);
          group.add(seam);
        }
        const capGeo = trackGeo(new THREE.BoxGeometry(monoW * 0.54, 0.03, 0.08));
        const capMat = trackMat(new THREE.MeshBasicMaterial({ color: c.topAccent }));
        const cap = new THREE.Mesh(capGeo, capMat);
        cap.position.set(-monoW * 0.14, baseY + monoH + 0.016, monoD * 0.38);
        group.add(cap);
      } else if (c.layout?.kind === "proxy") {
        const info = buildNodeInfo(c.id, "proxy", 0, 1, topology.slug);
        addNodeBox(
          group,
          c.id,
          w - 0.2,
          0.28,
          d - 0.18,
          0,
          baseY,
          0,
          c.baseColor,
          c.edgeColor,
          info
        );
        const capGeo = trackGeo(new THREE.BoxGeometry((w - 0.2) * 0.5, 0.025, 0.06));
        const capMat = trackMat(new THREE.MeshBasicMaterial({ color: c.topAccent }));
        const cap = new THREE.Mesh(capGeo, capMat);
        cap.position.set(0, baseY + 0.295, 0);
        group.add(cap);
      } else if (c.layout?.kind === "users") {
        const info = buildNodeInfo(c.id, "users", 0, 1, topology.slug);
        // Voxel Minecraft Villager figure facing +Z toward the camera
        const u = 0.032;
        const SKIN = 0xbd8e72;
        const SKIN_EDGE = 0x7d5b47;
        const ROBE = 0x7e5434;
        const ROBE_DARK = 0x623f25;
        const ROBE_EDGE = 0x452c19;
        const BROW = 0x432b1a;

        // Lower robe skirt
        addNodeBox(group, c.id, 8 * u, 10 * u, 6 * u, 0, baseY, 0, ROBE_DARK, ROBE_EDGE, info);
        // Upper robe torso
        addNodeBox(group, c.id, 8 * u, 10 * u, 6 * u, 0, baseY + 10 * u, 0, ROBE, ROBE_EDGE, info);
        // Crossed arms in front (+Z)
        addNodeBox(
          group,
          c.id,
          10 * u,
          3.8 * u,
          3.4 * u,
          0,
          baseY + 12.6 * u,
          3.1 * u,
          ROBE,
          ROBE_EDGE,
          info
        );
        // Tall Villager head (8×10×8)
        addNodeBox(
          group,
          c.id,
          8 * u,
          10 * u,
          8 * u,
          0,
          baseY + 20 * u,
          0,
          SKIN,
          SKIN_EDGE,
          info
        );
        // Iconic prominent Villager nose (+Z)
        addNodeBox(
          group,
          c.id,
          2 * u,
          4 * u,
          2.2 * u,
          0,
          baseY + 21.3 * u,
          4 * u + 1.1 * u,
          SKIN,
          SKIN_EDGE,
          info
        );

        const addFacePx = (
          pw: number,
          ph: number,
          pd: number,
          px: number,
          py: number,
          pz: number,
          color: number
        ) => {
          const g = trackGeo(new THREE.BoxGeometry(pw, ph, pd));
          const m = trackMat(new THREE.MeshBasicMaterial({ color }));
          const mesh = new THREE.Mesh(g, m);
          mesh.position.set(px, py, pz);
          group.add(mesh);
        };
        const faceZ = 4 * u + 0.005;
        // Dark brown unibrow
        addFacePx(6.2 * u, 1.1 * u, 0.008, 0, baseY + 26.2 * u, faceZ, BROW);
        // Left & right emerald-green villager eyes
        addFacePx(1.1 * u, 1.2 * u, 0.008, -2.5 * u, baseY + 25.0 * u, faceZ, 0xf2f4f7);
        addFacePx(1.0 * u, 1.2 * u, 0.01, -1.5 * u, baseY + 25.0 * u, faceZ + 0.002, 0x34a853);
        addFacePx(1.1 * u, 1.2 * u, 0.008, 2.5 * u, baseY + 25.0 * u, faceZ, 0xf2f4f7);
        addFacePx(1.0 * u, 1.2 * u, 0.01, 1.5 * u, baseY + 25.0 * u, faceZ + 0.002, 0x34a853);
        // Subtle darker sleeve cuff crease in middle of crossed arms
        addFacePx(2.4 * u, 3.8 * u, 0.012, 0, baseY + 14.5 * u, 3.1 * u + 1.72 * u, ROBE_DARK);
      } else if (c.layout?.kind === "devs") {
        const info = buildNodeInfo(c.id, "devs", 0, 1, topology.slug);
        // Voxel Minecraft Steve figure facing +Z toward the camera
        const u = 0.032;
        const SKIN = 0xb58462;
        const SKIN_EDGE = 0x7a563d;
        const HAIR = 0x4a3122;
        const HAIR_EDGE = 0x2c1c13;
        const SHIRT = 0x009ba8;
        const SHIRT_EDGE = 0x006c75;
        const PANTS = 0x3e3d8a;
        const PANTS_EDGE = 0x252459;
        const SHOE = 0x5c5c5c;
        const SHOE_EDGE = 0x363636;

        // Shoes (L & R)
        for (const sx of [-2 * u, 2 * u]) {
          addNodeBox(group, c.id, 4 * u, 2 * u, 4 * u, sx, baseY, 0, SHOE, SHOE_EDGE, info);
        }
        // Legs / jeans (L & R)
        for (const sx of [-2 * u, 2 * u]) {
          addNodeBox(
            group,
            c.id,
            4 * u,
            10 * u,
            4 * u,
            sx,
            baseY + 2 * u,
            0,
            PANTS,
            PANTS_EDGE,
            info
          );
        }
        // Torso (cyan shirt)
        addNodeBox(
          group,
          c.id,
          8 * u,
          12 * u,
          4 * u,
          0,
          baseY + 12 * u,
          0,
          SHIRT,
          SHIRT_EDGE,
          info
        );
        // Arms (skin forearms + cyan sleeves)
        for (const sx of [-6 * u, 6 * u]) {
          addNodeBox(
            group,
            c.id,
            4 * u,
            8 * u,
            4 * u,
            sx,
            baseY + 12 * u,
            0,
            SKIN,
            SKIN_EDGE,
            info
          );
          addNodeBox(
            group,
            c.id,
            4 * u,
            4 * u,
            4 * u,
            sx,
            baseY + 20 * u,
            0,
            SHIRT,
            SHIRT_EDGE,
            info
          );
        }
        // Head (skin block)
        addNodeBox(
          group,
          c.id,
          8 * u,
          8 * u,
          8 * u,
          0,
          baseY + 24 * u,
          0,
          SKIN,
          SKIN_EDGE,
          info
        );
        // Hair cap on top
        addNodeBox(
          group,
          c.id,
          8.2 * u,
          2.1 * u,
          8.2 * u,
          0,
          baseY + 30.2 * u,
          0,
          HAIR,
          HAIR_EDGE,
          info
        );
        // Helper for flat pixel face/hair details (facing +Z toward camera)
        const addFacePx = (
          pw: number,
          ph: number,
          pd: number,
          px: number,
          py: number,
          pz: number,
          color: number
        ) => {
          const g = trackGeo(new THREE.BoxGeometry(pw, ph, pd));
          const m = trackMat(new THREE.MeshBasicMaterial({ color }));
          const mesh = new THREE.Mesh(g, m);
          mesh.position.set(px, py, pz);
          group.add(mesh);
        };
        const faceZ = 4 * u + 0.004;
        // Side bangs on front face corners
        addFacePx(1.2 * u, 1.2 * u, 0.008, -3.4 * u, baseY + 29.6 * u, faceZ, HAIR);
        addFacePx(1.2 * u, 1.2 * u, 0.008, 3.4 * u, baseY + 29.6 * u, faceZ, HAIR);
        // Back hair panel (-Z)
        addFacePx(8.05 * u, 4.6 * u, 0.012, 0, baseY + 28 * u, -4 * u - 0.004, HAIR);
        // Left & right eyes (white sclera + indigo pupil)
        addFacePx(1 * u, 1 * u, 0.008, -2.5 * u, baseY + 27.6 * u, faceZ, 0xf2f4f7);
        addFacePx(1 * u, 1 * u, 0.01, -1.5 * u, baseY + 27.6 * u, faceZ + 0.002, 0x4b3e9e);
        addFacePx(1 * u, 1 * u, 0.008, 2.5 * u, baseY + 27.6 * u, faceZ, 0xf2f4f7);
        addFacePx(1 * u, 1 * u, 0.01, 1.5 * u, baseY + 27.6 * u, faceZ + 0.002, 0x4b3e9e);
        // Nose & goatee/smile
        addFacePx(2 * u, 0.9 * u, 0.008, 0, baseY + 26.5 * u, faceZ, 0x8f6246);
        addFacePx(4 * u, 1.0 * u, 0.008, 0, baseY + 25.3 * u, faceZ, 0x5c3c28);
        addFacePx(1 * u, 0.9 * u, 0.008, -1.5 * u, baseY + 26.1 * u, faceZ, 0x5c3c28);
        addFacePx(1 * u, 0.9 * u, 0.008, 1.5 * u, baseY + 26.1 * u, faceZ, 0x5c3c28);
        // Collar neckline accent on shirt front
        addFacePx(2.2 * u, 1.0 * u, 0.008, 0, baseY + 23.4 * u, 2 * u + 0.004, SKIN);
      } else if (c.layout?.kind === "external-s3") {
        for (let i = 0; i < 3; i++) {
          const ty = baseY + i * 0.19;
          const info = buildNodeInfo(c.id, "external-s3", i, 3, topology.slug);
          addNodeBox(
            group,
            c.id,
            w - 0.36,
            0.15,
            d - 0.36,
            0,
            ty,
            0,
            c.baseColor,
            c.edgeColor,
            info
          );
        }
        const capGeo = trackGeo(new THREE.BoxGeometry(0.68, 0.025, 0.06));
        const capMat = trackMat(new THREE.MeshBasicMaterial({ color: c.topAccent }));
        const cap = new THREE.Mesh(capGeo, capMat);
        cap.position.set(-0.32, baseY + 0.55, (d - 0.36) * 0.4);
        group.add(cap);
      } else if (c.layout?.kind === "external-db") {
        let idx = 0;
        for (const ox of [-0.36, 0.36]) {
          for (let i = 0; i < 3; i++) {
            const info = buildNodeInfo(c.id, "external-db", idx++, 6, topology.slug);
            addNodeBox(
              group,
              c.id,
              0.58,
              0.18,
              d - 0.42,
              ox,
              baseY + i * 0.22,
              0,
              c.baseColor,
              c.edgeColor,
              info
            );
          }
          const capGeo = trackGeo(new THREE.BoxGeometry(0.36, 0.025, 0.06));
          const capMat = trackMat(new THREE.MeshBasicMaterial({ color: c.topAccent }));
          const cap = new THREE.Mesh(capGeo, capMat);
          cap.position.set(ox, baseY + 0.64, (d - 0.42) * 0.38);
          group.add(cap);
        }
      } else {
        const plateHeight = h / c.layers;
        const seamGap = 0.045;
        for (let i = 0; i < c.layers; i++) {
          const yBottom = baseY + i * (plateHeight + seamGap);
          addNodeBox(
            group,
            c.id,
            w,
            plateHeight,
            d,
            0,
            yBottom,
            0,
            c.baseColor,
            c.edgeColor
          );
        }
        const topY = baseY + c.layers * plateHeight + (c.layers - 1) * seamGap;
        const barGeo = trackGeo(new THREE.BoxGeometry(w * 0.44, 0.03, 0.06));
        const barMat = trackMat(new THREE.MeshBasicMaterial({ color: c.topAccent }));
        const bar = new THREE.Mesh(barGeo, barMat);
        bar.position.set(-w * 0.22, topY + 0.016, d * 0.42);
        group.add(bar);
      }

      root.add(group);
      clusterVisuals.set(c.id, {
        edgeMat: padLineMat,
        baseEdgeColor: c.edgeColor,
        pos: posVec,
        size: c.size,
      });
    }

    // Build orthogonal connection lines + signal pulses
    const pulses: Array<{
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      baseColor: number;
      curve: THREE.CurvePath<THREE.Vector3>;
      t: number;
      speed: number;
      dir: 1 | -1;
      from: string;
      to: string;
      isDns: boolean;
      isUserEntry: boolean;
      isStandbyFailover?: "prod" | "dev";
    }> = [];
    const linkVisuals: Array<{
      from: string;
      to: string;
      line: THREE.Line;
      mat: THREE.LineBasicMaterial | THREE.LineDashedMaterial;
      solidLine?: THREE.Line;
      solidMat?: THREE.LineBasicMaterial;
      baseColor: number;
      baseOpacity: number;
      isDns: boolean;
      isUserEntry: boolean;
      isStandbyFailover?: "prod" | "dev";
    }> = [];
    const pulseGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.04, 0.14));

    const getAnchor = (
      from: { pos: THREE.Vector3; size: [number, number, number] },
      to: { pos: THREE.Vector3; size: [number, number, number] }
    ) => {
      const dx = to.pos.x - from.pos.x;
      const dz = to.pos.z - from.pos.z;
      const y = -0.39;
      if (Math.abs(dz) < 0.05) {
        return new THREE.Vector3(
          from.pos.x + Math.sign(dx) * (from.size[0] / 2),
          y,
          from.pos.z
        );
      }
      return new THREE.Vector3(
        from.pos.x,
        y,
        from.pos.z + Math.sign(dz) * (from.size[2] / 2)
      );
    };

    for (const link of topology.links) {
      const a = clusterVisuals.get(link.from);
      const b = clusterVisuals.get(link.to);
      if (!a || !b) continue;

      const y = -0.39;
      const aIsSideExt =
        link.laneZ === undefined &&
        Math.abs(a.pos.x - b.pos.x) > (a.size[0] + b.size[0]) * 0.5 &&
        a.pos.z >= b.pos.z - b.size[2] / 2 &&
        a.pos.z <= b.pos.z + b.size[2] / 2;
      const start = aIsSideExt
        ? new THREE.Vector3(
            a.pos.x + Math.sign(b.pos.x - a.pos.x) * (a.size[0] / 2),
            y,
            a.pos.z
          )
        : getAnchor(a, b);
      const end = aIsSideExt
        ? new THREE.Vector3(
            b.pos.x - Math.sign(b.pos.x - a.pos.x) * (b.size[0] / 2),
            y,
            a.pos.z
          )
        : getAnchor(b, a);
      const isCollinearX = Math.abs(start.x - end.x) < 0.01;
      const isCollinearZ = Math.abs(start.z - end.z) < 0.01;
      const midZ = link.laneZ ?? (start.z + end.z) * 0.5;
      const points =
        isCollinearX || isCollinearZ
          ? [start, end]
          : [
              start,
              new THREE.Vector3(start.x, -0.39, midZ),
              new THREE.Vector3(end.x, -0.39, midZ),
              end,
            ];

      const lineGeo = trackGeo(new THREE.BufferGeometry().setFromPoints(points));
      const lineMat = link.dashed
        ? trackMat(
            new THREE.LineDashedMaterial({
              color: link.color,
              dashSize: 0.2,
              gapSize: 0.16,
              transparent: true,
              opacity: 0.72,
            })
          )
        : trackMat(
            new THREE.LineBasicMaterial({
              color: link.color,
              transparent: true,
              opacity: 0.75,
            })
          );
      const line = new THREE.Line(lineGeo, lineMat);
      if (link.dashed) line.computeLineDistances();
      root.add(line);

      const standbyFailover: "prod" | "dev" | undefined =
        link.from === "prod-proxy" && link.to === "prod-backup"
          ? "prod"
          : link.from === "dev-proxy" && link.to === "dev-backup"
          ? "dev"
          : undefined;

      // Companion solid line for standby routes promoted to active during failover
      let solidLine: THREE.Line | undefined;
      let solidMat: THREE.LineBasicMaterial | undefined;
      if (standbyFailover) {
        solidMat = trackMat(
          new THREE.LineBasicMaterial({
            color: standbyFailover === "prod" ? 0x34b27b : 0xf2f4f7,
            transparent: true,
            opacity: 0.96,
          })
        );
        solidLine = new THREE.Line(lineGeo, solidMat);
        solidLine.visible = false;
        root.add(solidLine);
      }

      const baseOpacity = link.dashed ? 0.72 : 0.75;
      const isDns = link.from === "dns-rr" || link.to === "dns-rr";
      const isUserEntry =
        link.from === "users" ||
        link.to === "users" ||
        link.from === "devs" ||
        link.to === "devs";
      linkVisuals.push({
        from: link.from,
        to: link.to,
        line,
        mat: lineMat,
        solidLine,
        solidMat,
        baseColor: link.color,
        baseOpacity,
        isDns: isDns && !isUserEntry,
        isUserEntry,
        isStandbyFailover: standbyFailover,
      });

      const shouldCreatePulses =
        (link.pulseCount > 0 || Boolean(standbyFailover)) &&
        !prefersReducedMotion;

      if (shouldCreatePulses) {
        const path = new THREE.CurvePath<THREE.Vector3>();
        for (let i = 0; i < points.length - 1; i++) {
          path.add(new THREE.LineCurve3(points[i], points[i + 1]));
        }
        const pColor = standbyFailover
          ? standbyFailover === "prod"
            ? 0x34b27b
            : 0xf2f4f7
          : link.color === 0x343a44
          ? 0x8e95a0
          : link.color;
        const pMat = trackMat(new THREE.MeshBasicMaterial({ color: pColor }));
        const pulse = new THREE.Mesh(pulseGeo, pMat);
        if (standbyFailover) pulse.visible = false;
        root.add(pulse);
        pulses.push({
          mesh: pulse,
          mat: pMat,
          baseColor: pColor,
          curve: path,
          t: Math.random(),
          speed: standbyFailover ? 0.28 : link.speed,
          dir: 1,
          from: link.from,
          to: link.to,
          isDns: isDns && !isUserEntry,
          isUserEntry,
          isStandbyFailover: standbyFailover,
        });

        if (link.bidirectional) {
          const retMat = trackMat(new THREE.MeshBasicMaterial({ color: pColor }));
          const retPulse = new THREE.Mesh(pulseGeo, retMat);
          root.add(retPulse);
          pulses.push({
            mesh: retPulse,
            mat: retMat,
            baseColor: pColor,
            curve: path,
            t: 0.5,
            speed: link.speed * 0.85,
            dir: -1,
            from: link.from,
            to: link.to,
            isDns: isDns && !isUserEntry,
            isUserEntry,
            isStandbyFailover: standbyFailover,
          });
        }
      }
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    const pointerPx = { x: 0, y: 0 };
    let pointerDownPos = { x: 0, y: 0 };
    let hoveredClusterId: string | null = null;
    let hoveredNodeId: string | null = null;
    let isDragging = false;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerPx.x = e.clientX - rect.left;
      pointerPx.y = e.clientY - rect.top;
      pointer.set(
        (pointerPx.x / rect.width) * 2 - 1,
        -(pointerPx.y / rect.height) * 2 + 1
      );

      if (isDragging) {
        onHoverRef.current?.(null);
        return;
      }

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const top =
        hits.length > 0
          ? (hits[0].object.userData as {
              clusterId?: string;
              nodeInfo?: SelectedNodeInfo;
            })
          : null;

      hoveredClusterId = top?.clusterId ?? null;
      hoveredNodeId = top?.nodeInfo?.nodeId ?? null;

      if (top?.clusterId) {
        const clusterSpec = topology.clusters.find(
          (c) => c.id === top.clusterId
        );
        renderer.domElement.style.cursor = "pointer";
        onHoverRef.current?.({
          clusterId: top.clusterId,
          label: top.nodeInfo?.label ?? top.clusterId,
          role: top.nodeInfo
            ? `${top.nodeInfo.role} · ${top.nodeInfo.sizeClass}`
            : clusterSpec?.role ?? "",
          accentHex: clusterSpec?.accentHex ?? "#4C8DFF",
          x: pointerPx.x,
          y: pointerPx.y,
          stageW: rect.width,
          stageH: rect.height,
        });
      } else {
        renderer.domElement.style.cursor = "grab";
        onHoverRef.current?.(null);
      }
    };

    const handlePointerLeave = () => {
      isDragging = false;
      hoveredClusterId = null;
      hoveredNodeId = null;
      onHoverRef.current?.(null);
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
      isDragging = true;
      onHoverRef.current?.(null);
    };

    const handlePointerUp = (e: PointerEvent) => {
      isDragging = false;
      const dist = Math.hypot(
        e.clientX - pointerDownPos.x,
        e.clientY - pointerDownPos.y
      );
      if (dist > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const clickPtr = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(clickPtr, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const data = hits[0].object.userData as {
          clusterId?: string;
          nodeInfo?: SelectedNodeInfo;
        };
        if (data.nodeInfo) {
          onSelectNodeRef.current(data.nodeInfo);
        } else if (data.clusterId) {
          onSelectNodeRef.current(null);
          onSelectClusterRef.current(data.clusterId);
        }
      }
    };

    renderer.domElement.addEventListener("pointermove", handlePointerMove);
    renderer.domElement.addEventListener("pointerleave", handlePointerLeave);
    renderer.domElement.addEventListener("pointerdown", handlePointerDown);
    renderer.domElement.addEventListener("pointerup", handlePointerUp);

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
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const whiteColor = new THREE.Color(0xf2f4f7);
    const tmpEdge = new THREE.Color();
    const tmpFill = new THREE.Color();
    const DEAD_FILL = 0x0c0d10;
    const DEAD_EDGE = 0x5c1d28;
    const ERROR_RED = 0xed1844;
    const meshClusterIds = ["openstack", "proxmox", "hyper-v"];

    const applyVisualHighlight = () => {
      const selCluster = selectedClusterRef.current;
      const selNode = selectedNodeRef.current;
      const killed = killedRef.current;
      const isMeshSpike = topology.slug === "ha-cluster-evaluation";
      const aliveCount = isMeshSpike
        ? meshClusterIds.filter((id) => !killed.has(id)).length
        : 3;
      const totalOutage = isMeshSpike && aliveCount === 0;
      const prodOutage =
        !isMeshSpike && killed.has("prod-main") && killed.has("prod-backup");
      const devOutage =
        !isMeshSpike && killed.has("dev-main") && killed.has("dev-backup");
      const prodFailover =
        !isMeshSpike && killed.has("prod-main") && !killed.has("prod-backup");
      const devFailover =
        !isMeshSpike && killed.has("dev-main") && !killed.has("dev-backup");
      const infraDown = !isMeshSpike && killed.has("infra");

      for (const zv of zoneVisuals) {
        if (zv.id === "prod" && prodOutage) {
          zv.edgeMat.color.setHex(ERROR_RED);
          zv.edgeMat.opacity = 0.95;
        } else if (zv.id === "dev" && devOutage) {
          zv.edgeMat.color.setHex(ERROR_RED);
          zv.edgeMat.opacity = 0.95;
        } else if (zv.id === "infra" && infraDown) {
          zv.edgeMat.color.setHex(0xe57000);
          zv.edgeMat.opacity = 0.78;
        } else {
          zv.edgeMat.color.setHex(zv.baseColor);
          zv.edgeMat.opacity = 0.58;
        }
      }

      for (const [id, v] of clusterVisuals.entries()) {
        const isKilled = killed.has(id);
        const isOutageEndpoint =
          (totalOutage && (id === "users" || id === "dns-rr")) ||
          (prodOutage && (id === "prod-proxy" || id === "users")) ||
          (devOutage && id === "dev-proxy") ||
          (devOutage && infraDown && id === "devs");
        const isSelected = id === selCluster;
        const isHovered = id === hoveredClusterId && !hoveredNodeId;
        if (isOutageEndpoint) {
          v.edgeMat.color.setHex(ERROR_RED);
          v.edgeMat.opacity = 1;
        } else if (isKilled) {
          v.edgeMat.color.setHex(isSelected ? ERROR_RED : DEAD_EDGE);
          v.edgeMat.opacity = isSelected ? 0.9 : 0.55;
        } else if (isSelected) {
          tmpEdge.setHex(v.baseEdgeColor).lerp(whiteColor, 0.35);
          v.edgeMat.color.copy(tmpEdge);
          v.edgeMat.opacity = 1;
        } else if (isHovered) {
          tmpEdge.setHex(v.baseEdgeColor).lerp(whiteColor, 0.25);
          v.edgeMat.color.copy(tmpEdge);
          v.edgeMat.opacity = 1;
        } else {
          v.edgeMat.color.setHex(v.baseEdgeColor);
          v.edgeMat.opacity = selCluster ? 0.4 : 0.88;
        }
      }

      for (const nv of nodeVisuals) {
        const isKilled = killed.has(nv.clusterId);
        const isNodeSelected = nv.nodeId === selNode;
        const isNodeHovered = nv.nodeId === hoveredNodeId;
        if (isKilled) {
          nv.meshMat.color.setHex(DEAD_FILL);
          nv.edgeMat.color.setHex(
            isNodeSelected || isNodeHovered ? ERROR_RED : DEAD_EDGE
          );
          nv.edgeMat.opacity = isNodeSelected || isNodeHovered ? 0.85 : 0.42;
        } else if (isNodeSelected) {
          tmpEdge.setHex(nv.baseEdge).lerp(whiteColor, 0.42);
          tmpFill.setHex(nv.baseFill).lerp(tmpEdge, 0.22);
          nv.meshMat.color.copy(tmpFill);
          nv.edgeMat.color.copy(tmpEdge);
          nv.edgeMat.opacity = 1;
        } else if (isNodeHovered) {
          tmpEdge.setHex(nv.baseEdge).lerp(whiteColor, 0.28);
          tmpFill.setHex(nv.baseFill).lerp(tmpEdge, 0.14);
          nv.meshMat.color.copy(tmpFill);
          nv.edgeMat.color.copy(tmpEdge);
          nv.edgeMat.opacity = 1;
        } else if (selNode) {
          nv.meshMat.color.setHex(nv.baseFill);
          nv.edgeMat.color.setHex(nv.baseEdge);
          nv.edgeMat.opacity = nv.clusterId === selCluster ? 0.62 : 0.28;
        } else {
          nv.meshMat.color.setHex(nv.baseFill);
          nv.edgeMat.color.setHex(nv.baseEdge);
          nv.edgeMat.opacity =
            selCluster && nv.clusterId !== selCluster ? 0.4 : 0.92;
        }
      }

      for (const lv of linkVisuals) {
        const linkDown = killed.has(lv.from) || killed.has(lv.to);
        const isPromoted =
          (lv.isStandbyFailover === "prod" && prodFailover) ||
          (lv.isStandbyFailover === "dev" && devFailover);

        if (lv.solidLine) {
          lv.solidLine.visible = isPromoted && !linkDown;
          lv.line.visible = !(isPromoted && !linkDown);
        }

        const userLinkFailed =
          lv.isUserEntry &&
          (totalOutage ||
            (prodOutage && lv.to === "prod-proxy") ||
            (devOutage && lv.to === "dev-proxy") ||
            (infraDown && lv.to === "infra" && lv.from === "devs"));
        if (userLinkFailed) {
          lv.mat.color.setHex(ERROR_RED);
          lv.mat.opacity = 1;
        } else if (linkDown) {
          lv.mat.color.setHex(
            lv.isDns || lv.isStandbyFailover || lv.from === "prod-proxy" || lv.from === "dev-proxy"
              ? DEAD_EDGE
              : 0x262930
          );
          lv.mat.opacity = lv.isDns || lv.isStandbyFailover ? 0.28 : 0.18;
        } else if (lv.isDns && isMeshSpike && aliveCount < 3) {
          lv.mat.color.setHex(0xf2f4f7);
          lv.mat.opacity = 0.96;
        } else {
          lv.mat.color.setHex(lv.baseColor);
          lv.mat.opacity = lv.baseOpacity;
        }
      }
    };

    const panBoundX = topology.baseSize[0] * 0.55;
    const panBoundZ = topology.baseSize[1] * 0.55;

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (focusGoalRef.current.active) {
        const factor = prefersReducedMotion ? 1 : 0.08;
        camera.position.lerp(focusGoalRef.current.pos, factor);
        controls.target.lerp(centerTargetRef.current, factor);
        if (Math.abs(camera.zoom - 1) > 0.005) {
          camera.zoom += (1 - camera.zoom) * factor;
          camera.updateProjectionMatrix();
        } else if (camera.zoom !== 1) {
          camera.zoom = 1;
          camera.updateProjectionMatrix();
        }
        if (
          camera.position.distanceTo(focusGoalRef.current.pos) < 0.03 &&
          controls.target.distanceTo(centerTargetRef.current) < 0.03 &&
          Math.abs(camera.zoom - 1) < 0.01
        ) {
          camera.zoom = 1;
          camera.updateProjectionMatrix();
          controls.target.copy(centerTargetRef.current);
          focusGoalRef.current.active = false;
        }
      }

      controls.update();

      // Keep pan bounded to the scene footprint without drifting camera angle
      const prevTx = controls.target.x;
      const prevTy = controls.target.y;
      const prevTz = controls.target.z;
      controls.target.x = THREE.MathUtils.clamp(
        controls.target.x,
        -panBoundX,
        panBoundX
      );
      controls.target.y = centerTargetRef.current.y;
      controls.target.z = THREE.MathUtils.clamp(
        controls.target.z,
        centerTargetRef.current.z - panBoundZ,
        centerTargetRef.current.z + panBoundZ
      );
      const dx = controls.target.x - prevTx;
      const dy = controls.target.y - prevTy;
      const dz = controls.target.z - prevTz;
      if (dx !== 0 || dy !== 0 || dz !== 0) {
        camera.position.x += dx;
        camera.position.y += dy;
        camera.position.z += dz;
      }

      const killed = killedRef.current;
      const isMeshSpike = topology.slug === "ha-cluster-evaluation";
      const aliveCount = isMeshSpike
        ? meshClusterIds.filter((id) => !killed.has(id)).length
        : 3;
      const totalOutage = isMeshSpike && aliveCount === 0;
      const prodOutage =
        !isMeshSpike && killed.has("prod-main") && killed.has("prod-backup");
      const devOutage =
        !isMeshSpike && killed.has("dev-main") && killed.has("dev-backup");
      const prodFailover =
        !isMeshSpike && killed.has("prod-main") && !killed.has("prod-backup");
      const devFailover =
        !isMeshSpike && killed.has("dev-main") && !killed.has("dev-backup");
      const infraDown = !isMeshSpike && killed.has("infra");
      const dnsBoost = aliveCount === 1 ? 1.8 : aliveCount === 2 ? 1.35 : 1;

      if (!prefersReducedMotion) {
        for (const p of pulses) {
          const linkDown =
            killed.has(p.from) ||
            (killed.has(p.to) && !(p.from === "devs" && p.to === "infra"));
          const standbyActive =
            !p.isStandbyFailover ||
            (p.isStandbyFailover === "prod" && prodFailover) ||
            (p.isStandbyFailover === "dev" && devFailover);
          if (linkDown || !standbyActive) {
            p.mesh.visible = false;
            continue;
          }
          p.mesh.visible = true;
          const userPulseFailed =
            p.isUserEntry &&
            (totalOutage ||
              (prodOutage && p.to === "prod-proxy") ||
              (devOutage && p.to === "dev-proxy") ||
              (infraDown && p.to === "infra" && p.from === "devs"));
          if (userPulseFailed) {
            p.mat.color.setHex(ERROR_RED);
          } else if (p.isDns && isMeshSpike && aliveCount < 3) {
            p.mat.color.setHex(0xf2f4f7);
          } else {
            p.mat.color.setHex(p.baseColor);
          }
          const mult = p.isDns && isMeshSpike ? dnsBoost : 1;
          p.t = (p.t + dt * p.speed * mult * p.dir + 1) % 1;
          const pos = p.curve.getPointAt(p.t);
          p.mesh.position.copy(pos);
          p.mesh.position.y = -0.38;
        }
      }

      applyVisualHighlight();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener("start", handleControlStart);
      controls.removeEventListener("end", handleControlEnd);
      controls.dispose();
      renderer.domElement.removeEventListener("wheel", handleWheel);
      renderer.domElement.removeEventListener("pointermove", handlePointerMove);
      renderer.domElement.removeEventListener("pointerleave", handlePointerLeave);
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [topology]);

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
          padding: 24,
          textAlign: "center",
        }}
      >
        WebGL is unavailable in this browser. Use the cluster selector to inspect
        each cluster.
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        touchAction: "none",
        overscrollBehavior: "contain",
      }}
      aria-label={`Interactive full-page 3D topology of ${topology.title}`}
      role="img"
    />
  );
};
