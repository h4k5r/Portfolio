"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Box, Button, Chip, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import {
  CLUSTER_TOPOLOGIES,
  type ClusterNodeSpec,
  type ClusterTopologySpec,
  type LegendItem,
} from "@/data/clusterTopologies";
import type {
  HoveredBlockTooltip,
  SelectedNodeInfo,
} from "./ClusterExplorerScene";

const ClusterExplorerScene = dynamic(
  () =>
    import("./ClusterExplorerScene").then((mod) => mod.ClusterExplorerScene),
  {
    ssr: false,
    loading: () => (
      <Box
        sx={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "0.75rem",
          color: "#8E95A0",
        }}
      >
        Loading 3D scene…
      </Box>
    ),
  }
);

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const getClusterNodes = (
  cluster: ClusterNodeSpec,
  slug: ClusterTopologySpec["slug"]
): SelectedNodeInfo[] => {
  const out: SelectedNodeInfo[] = [];
  const isMesh = slug === "ha-cluster-spike";
  if (cluster.layout?.kind === "kubeadm") {
    for (let i = 0; i < cluster.layout.lb; i++) {
      const n = String(i + 1).padStart(2, "0");
      out.push(
        i === 0
          ? {
              nodeId: `${cluster.id}:lb-${n}`,
              clusterId: cluster.id,
              label: `lb-${n}`,
              kind: "lb",
              role: "Control plane load balancer",
              sizeClass: "Small edge node",
              stack: ["Load balancer", "API server traffic", "Kubeadm"],
              description: `Control plane load balancer inside ${cluster.id}, distributing API requests across all 3 control plane nodes.`,
            }
          : {
              nodeId: `${cluster.id}:lb-${n}`,
              clusterId: cluster.id,
              label: `lb-${n}`,
              kind: "lb",
              role: "Worker load balancer",
              sizeClass: "Small edge node",
              stack: ["Load balancer", "Ingress / workload traffic", "Kubeadm"],
              description: `Worker load balancer inside ${cluster.id}, routing workload traffic across all worker nodes.`,
            }
      );
    }
    for (let i = 0; i < cluster.layout.cp; i++) {
      const n = String(i + 1).padStart(2, "0");
      out.push({
        nodeId: `${cluster.id}:cp-${n}`,
        clusterId: cluster.id,
        label: `cp-${n}`,
        kind: "cp",
        role: "Control plane node",
        sizeClass: "Small node",
        stack: isMesh ? ["Kubeadm", "Cilium Cluster Mesh"] : ["Kubeadm", "Cilium"],
        description: `Control plane node ${i + 1} of ${cluster.layout.cp} inside ${cluster.id} forming the 3-node quorum.`,
      });
    }
    for (let i = 0; i < cluster.layout.worker; i++) {
      const n = String(i + 1).padStart(2, "0");
      out.push({
        nodeId: `${cluster.id}:worker-${n}`,
        clusterId: cluster.id,
        label: `worker-${n}`,
        kind: "worker",
        role: "Worker node",
        sizeClass: "Large node",
        stack: isMesh
          ? ["Kubeadm", "Cilium Cluster Mesh", "RabbitMQ / KeyDB"]
          : cluster.id === "infra"
          ? ["Kubeadm", "Cilium", "Longhorn", "ArgoCD / LGTM / Vault / ARC"]
          : ["Kubeadm", "Cilium", "Longhorn"],
        description: isMesh
          ? `Large worker node ${i + 1} of ${cluster.layout.worker} inside ${cluster.id}, running meshed workloads and replicated stateful operators.`
          : `Large worker node ${i + 1} of ${cluster.layout.worker} inside ${cluster.id}, running scheduled workloads and Longhorn distributed block storage.`,
      });
    }
  } else if (cluster.layout?.kind === "microk8s") {
    out.push({
      nodeId: `${cluster.id}:microk8s-01`,
      clusterId: cluster.id,
      label: "microk8s-01",
      kind: "microk8s",
      role: "Backup single-node cluster",
      sizeClass: "Giant single node",
      stack: ["MicroK8s"],
      description: `Single giant MicroK8s node serving as the standby failover cluster for ${cluster.id}.`,
    });
  } else if (cluster.layout?.kind === "proxy") {
    out.push(
      cluster.id === "dns-rr"
        ? {
            nodeId: `${cluster.id}:dns-01`,
            clusterId: cluster.id,
            label: "dns-rr",
            kind: "proxy",
            role: "DNS round-robin",
            sizeClass: "Logical DNS layer",
            stack: ["DNS round-robin", "Active health checks", "Per-cluster HAProxy"],
            description:
              "DNS round-robin distributes client resolution across OpenStack, Proxmox, and Hyper-V clusters without a single central load balancer.",
          }
        : {
            nodeId: `${cluster.id}:proxy-01`,
            clusterId: cluster.id,
            label: cluster.id,
            kind: "proxy",
            role: "Reverse proxy",
            sizeClass: "Gateway node",
            stack: ["Reverse proxy"],
            description:
              "Routes incoming environment traffic to either the main (active) or backup (standby) cluster.",
          }
    );
  } else if (cluster.layout?.kind === "users") {
    out.push({
      nodeId: `${cluster.id}:client-01`,
      clusterId: cluster.id,
      label: "users",
      kind: "users",
      role: isMesh ? "Incoming client traffic" : "End users (Prod only)",
      sizeClass: "Villager · Users",
      stack: isMesh ? ["Client traffic"] : ["Prod access only"],
      description: isMesh
        ? "External users whose requests resolve via DNS round-robin across OpenStack, Proxmox, and Hyper-V."
        : "External end users (Minecraft Villager). Access is restricted strictly to Prod via prod-proxy.",
    });
  } else if (cluster.layout?.kind === "devs") {
    out.push({
      nodeId: `${cluster.id}:dev-01`,
      clusterId: cluster.id,
      label: "devs",
      kind: "devs",
      role: "Developers (Dev & Infra)",
      sizeClass: "Steve · Devs",
      stack: ["Dev access", "Infra access"],
      description:
        "Internal developers and platform engineers (Minecraft Steve) with access to Dev (via dev-proxy) and the shared Infra cluster.",
    });
  } else if (cluster.layout?.kind === "external-s3") {
    for (let i = 0; i < 3; i++) {
      const n = String(i + 1).padStart(2, "0");
      out.push({
        nodeId: `${cluster.id}:tray-${n}`,
        clusterId: cluster.id,
        label: `s3-tier-${n}`,
        kind: "external-s3",
        role: "External S3 object storage",
        sizeClass: "External storage block",
        stack: ["S3 object storage"],
        description:
          "Part of the external S3 object storage tier sitting outside the Kubernetes clusters.",
      });
    }
  } else if (cluster.layout?.kind === "external-db") {
    for (let i = 0; i < 6; i++) {
      const n = String(i + 1).padStart(2, "0");
      out.push({
        nodeId: `${cluster.id}:db-${n}`,
        clusterId: cluster.id,
        label: `db-unit-${n}`,
        kind: "external-db",
        role: "External database unit",
        sizeClass: "External database block",
        stack: ["External databases", "SQL"],
        description:
          "External database unit hosted outside the Kubernetes clusters.",
      });
    }
  }
  return out;
};

const LegendSwatch: React.FC<{ swatch: LegendItem["swatch"] }> = ({
  swatch,
}) => {
  switch (swatch) {
    case "infra":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 12,
            height: 12,
            bgcolor: "#16191D",
            border: "1px solid #4C8DFF",
            flexShrink: 0,
          }}
        />
      );
    case "prod":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 12,
            height: 12,
            bgcolor: "#111514",
            border: "1px solid #34B27B",
            flexShrink: 0,
          }}
        />
      );
    case "dev":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 12,
            height: 12,
            bgcolor: "#121519",
            border: "1px solid #8E95A0",
            flexShrink: 0,
          }}
        />
      );
    case "openstack":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 12,
            height: 12,
            bgcolor: "#191013",
            border: "1px solid #ED1844",
            flexShrink: 0,
          }}
        />
      );
    case "proxmox":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 12,
            height: 12,
            bgcolor: "#19130E",
            border: "1px solid #E57000",
            flexShrink: 0,
          }}
        />
      );
    case "hyperv":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 12,
            height: 12,
            bgcolor: "#0E141A",
            border: "1px solid #0078D4",
            flexShrink: 0,
          }}
        />
      );
    case "users":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            width: 14,
            flexShrink: 0,
          }}
        >
          <Box
            component="span"
            sx={{
              position: "relative",
              width: 7,
              height: 8,
              bgcolor: "#BD8E72",
              border: "1px solid #7D5B47",
              borderTop: "2px solid #432B1A",
            }}
          />
          <Box
            component="span"
            sx={{
              width: 10,
              height: 6,
              bgcolor: "#7E5434",
              border: "1px solid #452C19",
            }}
          />
        </Box>
      );
    case "devs":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            width: 14,
            flexShrink: 0,
          }}
        >
          <Box
            component="span"
            sx={{
              width: 7,
              height: 7,
              bgcolor: "#B58462",
              borderTop: "2px solid #4A3122",
              borderLeft: "1px solid #7A563D",
              borderRight: "1px solid #7A563D",
            }}
          />
          <Box
            component="span"
            sx={{
              width: 12,
              height: 6,
              bgcolor: "#009BA8",
              border: "1px solid #006C75",
            }}
          />
        </Box>
      );
    case "dns-rr":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 18,
            height: 8,
            bgcolor: "#121519",
            border: "1px dashed #8E95A0",
            flexShrink: 0,
          }}
        />
      );
    case "lb":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 14,
            height: 8,
            bgcolor: "#16191D",
            border: "1px solid #8E95A0",
            flexShrink: 0,
          }}
        />
      );
    case "cp":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 12,
            height: 12,
            bgcolor: "#14181E",
            border: "1px solid #8E95A0",
            flexShrink: 0,
          }}
        />
      );
    case "worker":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 16,
            height: 14,
            bgcolor: "#1A1F26",
            border: "1px solid #8E95A0",
            flexShrink: 0,
          }}
        />
      );
    case "microk8s":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 16,
            height: 16,
            bgcolor: "#161A20",
            border: "1px solid #8E95A0",
            flexShrink: 0,
          }}
        />
      );
    case "proxy":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 18,
            height: 8,
            bgcolor: "#14181E",
            border: "1px solid #8E95A0",
            flexShrink: 0,
          }}
        />
      );
    case "external":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 16,
            height: 12,
            bgcolor: "#0E1013",
            border: "1px dashed #525B68",
            flexShrink: 0,
          }}
        />
      );
    case "external-s3":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 16,
            height: 12,
            bgcolor: "#161410",
            border: "1px dashed #D99B26",
            flexShrink: 0,
          }}
        />
      );
    case "external-db":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 16,
            height: 12,
            bgcolor: "#101616",
            border: "1px dashed #2DB8B0",
            flexShrink: 0,
          }}
        />
      );
    case "cluster-plate":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            display: "inline-flex",
            flexDirection: "column",
            gap: "2px",
            width: 16,
            flexShrink: 0,
          }}
        >
          <Box
            component="span"
            sx={{
              height: 5,
              bgcolor: "#15181D",
              border: "1px solid #4C8DFF",
            }}
          />
          <Box
            component="span"
            sx={{
              height: 5,
              bgcolor: "#15181D",
              border: "1px solid #4C8DFF",
            }}
          />
        </Box>
      );
    case "active-line":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            position: "relative",
            width: 18,
            height: 2,
            bgcolor: "#8E95A0",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Box
            component="span"
            sx={{
              width: 4,
              height: 4,
              bgcolor: "#F2F4F7",
            }}
          />
        </Box>
      );
    case "mesh-line":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            position: "relative",
            width: 18,
            height: 2,
            bgcolor: "#4C8DFF",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Box
            component="span"
            sx={{
              width: 4,
              height: 4,
              bgcolor: "#4C8DFF",
            }}
          />
        </Box>
      );
    case "standby-line":
      return (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 18,
            height: 0,
            borderTop: "2px dashed #525B68",
            flexShrink: 0,
          }}
        />
      );
  }
};

interface ClusterExplorerViewProps {
  slug: ClusterTopologySpec["slug"];
}

export const ClusterExplorerView: React.FC<ClusterExplorerViewProps> = ({
  slug,
}) => {
  const topology = CLUSTER_TOPOLOGIES[slug];
  const searchParams = useSearchParams();
  const [selectedClusterId, setSelectedClusterId] = useState<string | null>(
    null
  );
  const [selectedNode, setSelectedNode] = useState<SelectedNodeInfo | null>(
    null
  );
  const [hoveredTooltip, setHoveredTooltip] =
    useState<HoveredBlockTooltip | null>(null);
  const [resetCounter, setResetCounter] = useState(0);
  const [killedClusters, setKilledClusters] = useState<string[]>([]);
  const [showLegend, setShowLegend] = useState(true);
  const [showFailover, setShowFailover] = useState(true);
  const isMeshSpike = slug === "ha-cluster-spike";
  const killableIds: readonly string[] = isMeshSpike
    ? ["openstack", "proxmox", "hyper-v"]
    : ["prod-main", "prod-backup", "dev-main", "dev-backup", "infra"];
  const aliveCount = killableIds.filter(
    (id) => !killedClusters.includes(id)
  ).length;
  const prodDown =
    !isMeshSpike &&
    killedClusters.includes("prod-main") &&
    killedClusters.includes("prod-backup");
  const devDown =
    !isMeshSpike &&
    killedClusters.includes("dev-main") &&
    killedClusters.includes("dev-backup");
  const prodFailover =
    !isMeshSpike &&
    killedClusters.includes("prod-main") &&
    !killedClusters.includes("prod-backup");
  const devFailover =
    !isMeshSpike &&
    killedClusters.includes("dev-main") &&
    !killedClusters.includes("dev-backup");
  const infraDown = !isMeshSpike && killedClusters.includes("infra");
  const totalOutage = isMeshSpike ? aliveCount === 0 : prodDown || devDown;

  const failoverStatus = (() => {
    if (isMeshSpike) {
      if (aliveCount === 3) return { text: "3/3 healthy", color: "#34B27B" };
      if (aliveCount === 2)
        return { text: "2/3 healthy · rerouted", color: "#D99B26" };
      if (aliveCount === 1)
        return { text: "1/3 healthy · degraded", color: "#E57000" };
      return { text: "0/3 healthy · 503 error", color: "#ED1844" };
    }
    if (prodDown && devDown)
      return { text: "PROD & DEV · 503 outage", color: "#ED1844" };
    if (prodDown) return { text: "PROD · 503 outage", color: "#ED1844" };
    if (devDown) return { text: "DEV · 503 outage", color: "#ED1844" };
    if (infraDown) return { text: `${aliveCount}/5 · infra offline`, color: "#E57000" };
    if (prodFailover || devFailover)
      return { text: `${aliveCount}/5 · failover active`, color: "#D99B26" };
    if (killedClusters.length > 0)
      return { text: `${aliveCount}/5 · standby down`, color: "#D99B26" };
    return { text: "5/5 healthy", color: "#34B27B" };
  })();

  const outageMessage = (() => {
    if (isMeshSpike) {
      return {
        code: "503 SERVICE_UNAVAILABLE · 0/3 clusters healthy",
        body: "DNS round-robin has no healthy backends. Client requests are failing.",
      };
    }
    const downEnvs = [
      ...(prodDown ? ["PROD"] : []),
      ...(devDown ? ["DEV"] : []),
    ].join(" & ");
    return {
      code: `503 SERVICE_UNAVAILABLE · ${downEnvs} outage`,
      body: `Both main and backup clusters are offline for ${downEnvs}. Reverse proxy has no healthy upstream${infraDown ? " (infra also offline)" : ""}.`,
    };
  })();

  useEffect(() => {
    setKilledClusters([]);
  }, [slug]);

  const handleToggleKill = (clusterId: string) => {
    setKilledClusters((prev) =>
      prev.includes(clusterId)
        ? prev.filter((id) => id !== clusterId)
        : [...prev, clusterId]
    );
  };

  const handleRestoreAll = () => {
    setKilledClusters([]);
  };

  useEffect(() => {
    const paramCluster = searchParams.get("cluster");
    if (paramCluster && topology.clusters.some((c) => c.id === paramCluster)) {
      setSelectedClusterId(paramCluster);
      setSelectedNode(null);
    }
  }, [searchParams, topology.clusters]);

  const selectedCluster = topology.clusters.find(
    (c) => c.id === selectedClusterId
  );
  const clusterNodes = selectedCluster
    ? getClusterNodes(selectedCluster, topology.slug)
    : [];
  const relatedLinks = selectedCluster
    ? topology.links.filter(
        (l) => l.from === selectedCluster.id || l.to === selectedCluster.id
      )
    : [];

  const handleSelectCluster = (clusterId: string) => {
    setSelectedClusterId(clusterId);
    setSelectedNode(null);
  };

  const handleSelectNode = (node: SelectedNodeInfo | null) => {
    setSelectedNode(node);
    if (node) {
      setSelectedClusterId(node.clusterId);
    }
  };

  const handleCloseDrawer = () => {
    setSelectedClusterId(null);
    setSelectedNode(null);
  };

  const handleResetView = () => {
    setSelectedClusterId(null);
    setSelectedNode(null);
    setResetCounter((n) => n + 1);
  };

  const renderFailoverBody = (minHeight: number) => {
    const renderToggle = (id: string, label: string) => {
      const isKilled = killedClusters.includes(id);
      const spec = topology.clusters.find((c) => c.id === id);
      return (
        <Box
          key={id}
          component="button"
          type="button"
          aria-pressed={isKilled}
          onClick={() => handleToggleKill(id)}
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            minHeight,
            px: 1.25,
            py: 0.5,
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.75rem",
            border: "1px solid",
            borderColor: isKilled ? "#ED1844" : "#343A44",
            bgcolor: isKilled ? "#191013" : "#101215",
            color: isKilled ? "#ED1844" : "#F2F4F7",
            transition: `border-color 150ms ${EASE}, color 150ms ${EASE}, background-color 150ms ${EASE}`,
            "&:hover": {
              borderColor: isKilled ? "#34B27B" : "#ED1844",
              color: isKilled ? "#34B27B" : "#ED1844",
            },
          }}
        >
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              width: 6,
              height: 6,
              bgcolor: isKilled ? "#ED1844" : spec?.accentHex ?? "#34B27B",
              flexShrink: 0,
            }}
          />
          <span>{isKilled ? `Restore ${label}` : `Kill ${label}`}</span>
        </Box>
      );
    };

    const restoreBtn =
      killedClusters.length > 0 ? (
        <Box
          component="button"
          type="button"
          onClick={handleRestoreAll}
          sx={{
            minHeight,
            px: 1.25,
            py: 0.5,
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.75rem",
            border: "1px solid #34B27B",
            bgcolor: "#111514",
            color: "#34B27B",
            alignSelf: "flex-start",
            "&:hover": { bgcolor: "#16201c" },
          }}
        >
          Restore all
        </Box>
      ) : null;

    if (isMeshSpike) {
      return (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
          {killableIds.map((id) => renderToggle(id, id))}
          {restoreBtn}
        </Box>
      );
    }

    const groups: Array<{
      env: string;
      statusColor: string;
      items: Array<{ id: string; label: string }>;
    }> = [
      {
        env: "Prod",
        statusColor: prodDown
          ? "#ED1844"
          : prodFailover || killedClusters.includes("prod-backup")
          ? "#D99B26"
          : "#34B27B",
        items: [
          { id: "prod-main", label: "main" },
          { id: "prod-backup", label: "backup" },
        ],
      },
      {
        env: "Dev",
        statusColor: devDown
          ? "#ED1844"
          : devFailover || killedClusters.includes("dev-backup")
          ? "#D99B26"
          : "#8E95A0",
        items: [
          { id: "dev-main", label: "main" },
          { id: "dev-backup", label: "backup" },
        ],
      },
      {
        env: "Infra",
        statusColor: infraDown ? "#E57000" : "#4C8DFF",
        items: [{ id: "infra", label: "infra" }],
      },
    ];

    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
        {groups.map((g) => (
          <Box
            key={g.env}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.75,
                width: 56,
                flexShrink: 0,
              }}
            >
              <Box
                component="span"
                aria-hidden="true"
                sx={{
                  width: 6,
                  height: 6,
                  bgcolor: g.statusColor,
                  flexShrink: 0,
                }}
              />
              <Typography
                sx={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.75rem",
                  color: "#C8CDD5",
                }}
              >
                {g.env}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, flex: 1 }}>
              {g.items.map((item) => renderToggle(item.id, item.label))}
              {g.env === "Infra" && restoreBtn}
            </Box>
          </Box>
        ))}
      </Box>
    );
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#0A0B0D",
      }}
    >
      {/* Top Bar */}
      <Box
        component="header"
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          width: "100%",
          bgcolor: "#0A0B0D",
          borderBottom: "1px solid #22262C",
          display: "flex",
          flexWrap: "nowrap",
          alignItems: "stretch",
          justifyContent: "space-between",
          overflowX: "auto",
          minHeight: { xs: 48, md: 56 },
        }}
      >
        <Box
          component={Link}
          href="/#systems"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.75,
            px: { xs: 1.5, sm: 3 },
            minHeight: { xs: 48, md: 56 },
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.75rem",
            color: "#C8CDD5",
            whiteSpace: "nowrap",
            flexShrink: 0,
            borderRight: "1px solid #22262C",
            transition: `color 150ms ${EASE}, background-color 150ms ${EASE}`,
            "&:hover": {
              color: "#4C8DFF",
              bgcolor: "#101215",
            },
          }}
        >
          <ArrowBackIcon sx={{ fontSize: 16 }} />
          <span>Back</span>
        </Box>

        <Box
          sx={{
            display: { xs: "none", lg: "flex" },
            alignItems: "center",
            gap: 1.5,
            px: 3,
            minWidth: 0,
          }}
        >
          <Box
            component="span"
            aria-hidden="true"
            sx={{ width: 6, height: 6, bgcolor: topology.statusColor }}
          />
          <Typography
            sx={{
              fontFamily: "var(--font-geist), sans-serif",
              fontSize: "0.9375rem",
              fontWeight: 500,
              color: "#F2F4F7",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {topology.title}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "stretch", flexShrink: 0 }}>
          {(["baremetal-k8s", "ha-cluster-spike"] as const).map((tabSlug) => {
            const item = CLUSTER_TOPOLOGIES[tabSlug];
            const isActive = tabSlug === slug;
            return (
              <Box
                key={tabSlug}
                component={Link}
                href={`/systems/${tabSlug}`}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.75,
                  px: { xs: 1.5, sm: 3 },
                  minHeight: { xs: 48, md: 56 },
                  whiteSpace: "nowrap",
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.75rem",
                  color: isActive ? "#F2F4F7" : "#8E95A0",
                  bgcolor: isActive ? "#101215" : "transparent",
                  borderLeft: "1px solid #22262C",
                  borderBottom: isActive
                    ? "2px solid #4C8DFF"
                    : "2px solid transparent",
                  transition: `color 150ms ${EASE}, background-color 150ms ${EASE}`,
                  "&:hover": {
                    color: "#F2F4F7",
                    bgcolor: "#16191D",
                  },
                }}
              >
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    width: 6,
                    height: 6,
                    bgcolor: item.statusColor,
                    flexShrink: 0,
                  }}
                />
                <span>{item.shortLabel}</span>
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* Mobile horizontal cluster pill bar (keeps 3D stage unobstructed) */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          alignItems: "center",
          gap: 1,
          px: 2,
          py: 1,
          bgcolor: "#0A0B0D",
          borderBottom: "1px solid #22262C",
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {topology.clusters.map((cluster) => {
          const isActive = cluster.id === selectedClusterId;
          return (
            <Box
              key={cluster.id}
              component="button"
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                isActive ? handleCloseDrawer() : handleSelectCluster(cluster.id)
              }
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.75,
                minHeight: 34,
                px: 1.25,
                py: 0.5,
                whiteSpace: "nowrap",
                flexShrink: 0,
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.75rem",
                border: "1px solid",
                borderColor: isActive ? "#4C8DFF" : "#22262C",
                bgcolor: isActive ? "#16191D" : "#101215",
                color: isActive ? "#F2F4F7" : "#C8CDD5",
              }}
            >
              <Box
                component="span"
                aria-hidden="true"
                sx={{
                  width: 6,
                  height: 6,
                  bgcolor: cluster.accentHex,
                  flexShrink: 0,
                }}
              />
              <span>{cluster.label}</span>
            </Box>
          );
        })}
      </Box>

      {/* Full-Page 3D Stage */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 360, sm: 420, md: "calc(100vh - 56px)" },
          minHeight: { md: 580 },
          bgcolor: "#0A0B0D",
          borderBottom: "1px solid #22262C",
        }}
      >
        <ClusterExplorerScene
          topology={topology}
          selectedClusterId={selectedClusterId}
          selectedNodeId={selectedNode?.nodeId ?? null}
          killedClusters={killedClusters}
          resetCounter={resetCounter}
          onSelectCluster={handleSelectCluster}
          onSelectNode={handleSelectNode}
          onHoverTooltip={setHoveredTooltip}
        />

        {/* Total outage error banner (all 3 hypervisor clusters killed) */}
        {totalOutage && (
          <Box
            role="alert"
            sx={{
              position: "absolute",
              top: { xs: 68, md: 64 },
              left: "50%",
              transform: {
                xs: "translateX(-50%)",
                md: selectedCluster
                  ? "translateX(calc(-50% - 180px))"
                  : "translateX(-50%)",
              },
              zIndex: 25,
              width: { xs: "calc(100% - 32px)", sm: "auto" },
              maxWidth: 520,
              px: 2.5,
              py: 1.5,
              bgcolor: "#191013",
              border: "1px solid #ED1844",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography
                className="tabular-nums"
                sx={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  color: "#ED1844",
                  mb: 0.25,
                }}
              >
                {outageMessage.code}
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.8125rem",
                  color: "#F2F4F7",
                  lineHeight: 1.4,
                }}
              >
                {outageMessage.body}
              </Typography>
            </Box>
            <Button
              type="button"
              variant="outlined"
              size="small"
              onClick={handleRestoreAll}
              sx={{
                borderColor: "#34B27B",
                color: "#34B27B",
                bgcolor: "#0A0B0D",
                fontSize: "0.75rem",
                borderRadius: 0,
                px: 1.5,
                py: 0.5,
                minHeight: 32,
                whiteSpace: "nowrap",
                "&:hover": {
                  borderColor: "#34B27B",
                  bgcolor: "#111514",
                },
              }}
            >
              Restore all
            </Button>
          </Box>
        )}

        {/* Cursor-following block name tooltip */}
        {hoveredTooltip && (() => {
          const flipX = hoveredTooltip.x > hoveredTooltip.stageW - 260;
          const flipY = hoveredTooltip.y < 76;
          return (
            <Box
              role="tooltip"
              sx={{
                position: "absolute",
                left: flipX ? hoveredTooltip.x - 14 : hoveredTooltip.x + 14,
                top: flipY ? hoveredTooltip.y + 18 : hoveredTooltip.y - 12,
                transform: `translate(${flipX ? "-100%" : "0"}, ${flipY ? "0" : "-100%"})`,
                pointerEvents: "none",
                zIndex: 20,
                px: 1.5,
                py: 1,
                bgcolor: "#0A0B0D",
                border: "1px solid #4C8DFF",
                display: "flex",
                flexDirection: "column",
                gap: 0.25,
                whiteSpace: "nowrap",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    width: 6,
                    height: 6,
                    bgcolor: hoveredTooltip.accentHex,
                    flexShrink: 0,
                  }}
                />
                <Typography
                  sx={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    color: "#F2F4F7",
                  }}
                >
                  {hoveredTooltip.label === hoveredTooltip.clusterId
                    ? hoveredTooltip.label
                    : `${hoveredTooltip.clusterId} / ${hoveredTooltip.label}`}
                </Typography>
              </Box>
              {hoveredTooltip.role && (
                <Typography
                  sx={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.75rem",
                    color: "#8E95A0",
                  }}
                >
                  {hoveredTooltip.role}
                </Typography>
              )}
            </Box>
          );
        })()}

        {/* Top-left cluster pill strip (desktop) */}
        <Box
          sx={{
            position: "absolute",
            top: 16,
            left: 16,
            right: { md: selectedCluster ? 376 : 160 },
            display: { xs: "none", md: "flex" },
            flexWrap: "wrap",
            gap: 1,
            pointerEvents: "none",
          }}
        >
          {topology.clusters.map((cluster) => {
            const isActive = cluster.id === selectedClusterId;
            return (
              <Box
                key={cluster.id}
                component="button"
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  isActive ? handleCloseDrawer() : handleSelectCluster(cluster.id)
                }
                sx={{
                  pointerEvents: "auto",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  minHeight: 32,
                  px: 1.5,
                  py: 0.5,
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.75rem",
                  border: "1px solid",
                  borderColor: isActive ? "#4C8DFF" : "#22262C",
                  bgcolor: isActive ? "#16191D" : "rgba(10, 11, 13, 0.92)",
                  color: isActive ? "#F2F4F7" : "#C8CDD5",
                  transition: `border-color 150ms ${EASE}, color 150ms ${EASE}, background-color 150ms ${EASE}`,
                  "&:hover": {
                    borderColor: "#4C8DFF",
                    color: "#F2F4F7",
                  },
                }}
              >
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    width: 6,
                    height: 6,
                    bgcolor: cluster.accentHex,
                    flexShrink: 0,
                  }}
                />
                <span>{cluster.label}</span>
              </Box>
            );
          })}
        </Box>

        {/* Top-right Reset View (desktop) */}
        <Box
          sx={{
            position: "absolute",
            top: 16,
            right: selectedCluster ? 376 : 16,
            display: { xs: "none", md: "block" },
          }}
        >
          <Button
            type="button"
            variant="outlined"
            size="small"
            startIcon={<RestartAltIcon sx={{ fontSize: "16px !important" }} />}
            onClick={handleResetView}
            sx={{
              borderColor: "#343A44",
              bgcolor: "rgba(10, 11, 13, 0.92)",
              color: "#C8CDD5",
              fontSize: "0.75rem",
              px: 1.5,
              py: 0.5,
              minHeight: 32,
              borderRadius: 0,
              "&:hover": {
                borderColor: "#4C8DFF",
                color: "#F2F4F7",
                bgcolor: "#16191D",
              },
            }}
          >
            Reset view
          </Button>
        </Box>

        {/* Bottom-left Legend (collapsible in place) */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            position: "absolute",
            bottom: 16,
            left: 16,
            flexDirection: "column",
            bgcolor: "rgba(10, 11, 13, 0.94)",
            border: "1px solid #22262C",
            maxWidth: 460,
          }}
        >
          <Box
            component="button"
            type="button"
            aria-expanded={showLegend}
            aria-label={showLegend ? "Hide legend" : "Show legend"}
            onClick={() => setShowLegend((v) => !v)}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              width: "100%",
              px: 1.5,
              py: 1,
              borderBottom: showLegend ? "1px solid #22262C" : "none",
              color: "#C8CDD5",
              transition: `color 150ms ${EASE}, background-color 150ms ${EASE}`,
              "&:hover": {
                color: "#F2F4F7",
                bgcolor: "#16191D",
              },
            }}
          >
            <Typography
              sx={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.75rem",
                color: "inherit",
              }}
            >
              Legend
            </Typography>
            {showLegend ? (
              <KeyboardArrowDownIcon sx={{ fontSize: 18, color: "#8E95A0" }} />
            ) : (
              <KeyboardArrowUpIcon sx={{ fontSize: 18, color: "#8E95A0" }} />
            )}
          </Box>
          {showLegend && (
            <Box
              sx={{
                p: 1.5,
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 0.75,
                columnGap: 2.5,
              }}
            >
              {topology.legend.map((item) => (
                <Box
                  key={item.label}
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <Box
                    sx={{
                      width: 20,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <LegendSwatch swatch={item.swatch} />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.75rem",
                        color: "#F2F4F7",
                        lineHeight: 1.25,
                      }}
                    >
                      {item.label}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.75rem",
                        color: "#8E95A0",
                        lineHeight: 1.25,
                      }}
                    >
                      {item.detail}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          )}
        </Box>

        {/* Failover simulation panel (collapsible in place) */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            position: "absolute",
            bottom: 56,
            right: selectedCluster ? 376 : 16,
            maxWidth: isMeshSpike ? 440 : 480,
            flexDirection: "column",
            bgcolor: "rgba(10, 11, 13, 0.94)",
            border: "1px solid",
            borderColor: totalOutage ? "#ED1844" : "#22262C",
          }}
        >
          <Box
            component="button"
            type="button"
            aria-expanded={showFailover}
            aria-label={
              showFailover ? "Hide failover test" : "Show failover test"
            }
            onClick={() => setShowFailover((v) => !v)}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              width: "100%",
              px: 1.5,
              py: 1,
              borderBottom: showFailover ? "1px solid #22262C" : "none",
              color: "#C8CDD5",
              transition: `color 150ms ${EASE}, background-color 150ms ${EASE}`,
              "&:hover": {
                color: "#F2F4F7",
                bgcolor: "#16191D",
              },
            }}
          >
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.5 }}>
              <Typography
                sx={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.75rem",
                  color: "inherit",
                  whiteSpace: "nowrap",
                }}
              >
                Failover test
              </Typography>
              <Typography
                className="tabular-nums"
                sx={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.75rem",
                  color: failoverStatus.color,
                  whiteSpace: "nowrap",
                }}
              >
                {failoverStatus.text}
              </Typography>
            </Box>
            {showFailover ? (
              <KeyboardArrowDownIcon sx={{ fontSize: 18, color: "#8E95A0" }} />
            ) : (
              <KeyboardArrowUpIcon sx={{ fontSize: 18, color: "#8E95A0" }} />
            )}
          </Box>
          {showFailover && (
            <Box sx={{ p: 1.5 }}>{renderFailoverBody(32)}</Box>
          )}
        </Box>

        {/* Bottom-right hover readout (desktop) */}
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            bottom: 16,
            right: selectedCluster ? 376 : 16,
            px: 1.5,
            py: 0.75,
            bgcolor: "rgba(10, 11, 13, 0.92)",
            border: "1px solid #22262C",
            pointerEvents: "none",
          }}
        >
          <Typography
            sx={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.75rem",
              color: "#8E95A0",
            }}
          >
            Drag to orbit · Scroll / pinch to zoom · Click any block to inspect
          </Typography>
        </Box>

        {/* Slide-over Inspector Drawer (Desktop) */}
        {selectedCluster && (
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              position: "absolute",
              top: 0,
              right: 0,
              bottom: 0,
              width: 360,
              bgcolor: "#101215",
              borderLeft: "1px solid #22262C",
              flexDirection: "column",
              overflowY: "auto",
            }}
          >
            <Box
              sx={{
                px: 3,
                py: 2,
                borderBottom: "1px solid #22262C",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 1,
              }}
            >
              {selectedNode ? (
                <Box
                  component="button"
                  type="button"
                  onClick={() => setSelectedNode(null)}
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.75,
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.75rem",
                    color: "#4C8DFF",
                    "&:hover": { color: "#6BA3FF" },
                  }}
                >
                  <ArrowBackIcon sx={{ fontSize: 16 }} />
                  <span>{selectedCluster.label}</span>
                </Box>
              ) : (
                <Typography
                  sx={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.75rem",
                    color: "#4C8DFF",
                  }}
                >
                  {selectedCluster.environment}
                </Typography>
              )}

              <Box
                component="button"
                type="button"
                aria-label="Close inspector"
                onClick={handleCloseDrawer}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 32,
                  height: 32,
                  color: "#8E95A0",
                  border: "1px solid #22262C",
                  "&:hover": { color: "#F2F4F7", borderColor: "#4C8DFF" },
                }}
              >
                <CloseIcon sx={{ fontSize: 16 }} />
              </Box>
            </Box>

            {selectedNode ? (
              <>
                <Box sx={{ p: 3, borderBottom: "1px solid #22262C" }}>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      color: "#34B27B",
                      mb: 0.5,
                    }}
                  >
                    {selectedNode.sizeClass}
                  </Typography>
                  <Typography
                    variant="h2"
                    sx={{
                      fontFamily: "var(--font-geist), sans-serif",
                      fontSize: "1.375rem",
                      fontWeight: 500,
                      color: "#F2F4F7",
                      mb: 0.5,
                    }}
                  >
                    {selectedNode.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      color: "#8E95A0",
                      mb: 2,
                    }}
                  >
                    {selectedNode.role}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#C8CDD5",
                      fontSize: "0.875rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {selectedNode.description}
                  </Typography>
                </Box>

                <Box sx={{ p: 3, borderBottom: "1px solid #22262C" }}>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      color: "#8E95A0",
                      mb: 1.5,
                    }}
                  >
                    Stack
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {selectedNode.stack.map((item) => (
                      <Chip
                        key={item}
                        label={item}
                        size="small"
                        sx={{
                          bgcolor: "#0A0B0D",
                          color: "#F2F4F7",
                          borderColor: "#343A44",
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              </>
            ) : (
              <>
                <Box sx={{ p: 3, borderBottom: "1px solid #22262C" }}>
                  <Typography
                    variant="h2"
                    sx={{
                      fontFamily: "var(--font-geist), sans-serif",
                      fontSize: "1.375rem",
                      fontWeight: 500,
                      color: "#F2F4F7",
                      mb: 0.5,
                    }}
                  >
                    {selectedCluster.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      color: "#8E95A0",
                      mb: selectedCluster.nodeSummary ? 1 : 2,
                    }}
                  >
                    {selectedCluster.role}
                  </Typography>
                  {selectedCluster.nodeSummary && (
                    <Typography
                      className="tabular-nums"
                      sx={{
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.75rem",
                        color: "#34B27B",
                        mb: 2,
                      }}
                    >
                      {selectedCluster.nodeSummary}
                    </Typography>
                  )}
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#C8CDD5",
                      fontSize: "0.875rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {selectedCluster.summary}
                  </Typography>
                  {killableIds.includes(selectedCluster.id) && (() => {
                      const isKilled = killedClusters.includes(
                        selectedCluster.id
                      );
                      return (
                        <Button
                          type="button"
                          variant="outlined"
                          size="small"
                          fullWidth
                          onClick={() => handleToggleKill(selectedCluster.id)}
                          sx={{
                            mt: 2,
                            minHeight: 36,
                            borderRadius: 0,
                            fontSize: "0.75rem",
                            fontFamily: "var(--font-geist-mono), monospace",
                            borderColor: isKilled ? "#34B27B" : "#ED1844",
                            color: isKilled ? "#34B27B" : "#ED1844",
                            bgcolor: isKilled ? "#111514" : "#191013",
                            "&:hover": {
                              borderColor: isKilled ? "#34B27B" : "#ED1844",
                              bgcolor: isKilled ? "#16201c" : "#241318",
                            },
                          }}
                        >
                          {isKilled
                            ? `Restore ${selectedCluster.label}`
                            : `Kill ${selectedCluster.label}`}
                        </Button>
                      );
                    })()}
                </Box>

                {clusterNodes.length > 0 && (
                  <Box sx={{ p: 3, borderBottom: "1px solid #22262C" }}>
                    <Typography
                      sx={{
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.75rem",
                        color: "#8E95A0",
                        mb: 1.5,
                      }}
                    >
                      Nodes ({clusterNodes.length})
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                      {clusterNodes.map((n) => (
                        <Box
                          key={n.nodeId}
                          component="button"
                          type="button"
                          onClick={() => handleSelectNode(n)}
                          sx={{
                            px: 1.5,
                            py: 0.5,
                            minHeight: 32,
                            fontFamily: "var(--font-geist-mono), monospace",
                            fontSize: "0.75rem",
                            border: "1px solid #22262C",
                            bgcolor: "#0A0B0D",
                            color: "#C8CDD5",
                            transition: `border-color 150ms ${EASE}, color 150ms ${EASE}`,
                            "&:hover": {
                              borderColor: "#4C8DFF",
                              color: "#F2F4F7",
                            },
                          }}
                        >
                          {n.label}
                        </Box>
                      ))}
                    </Box>
                  </Box>
                )}

                <Box sx={{ p: 3, borderBottom: "1px solid #22262C" }}>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      color: "#8E95A0",
                      mb: 1.5,
                    }}
                  >
                    Components
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {selectedCluster.components.map((comp) => (
                      <Chip
                        key={comp}
                        label={comp}
                        size="small"
                        sx={{
                          bgcolor: "#0A0B0D",
                          color: "#F2F4F7",
                          borderColor: "#343A44",
                        }}
                      />
                    ))}
                  </Box>
                </Box>

                <Box sx={{ p: 3, borderBottom: "1px solid #22262C" }}>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      color: "#8E95A0",
                      mb: 1.5,
                    }}
                  >
                    Connections
                  </Typography>
                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                    {relatedLinks.map((link) => {
                      const otherId =
                        link.from === selectedCluster.id ? link.to : link.from;
                      return (
                        <Box
                          key={`${link.from}-${link.to}`}
                          component="button"
                          type="button"
                          onClick={() => handleSelectCluster(otherId)}
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            gap: 0.5,
                            p: 1.5,
                            textAlign: "left",
                            border: "1px solid #22262C",
                            bgcolor: "#0A0B0D",
                            transition: `border-color 150ms ${EASE}`,
                            "&:hover": { borderColor: "#4C8DFF" },
                          }}
                        >
                          <Typography
                            sx={{
                              fontFamily: "var(--font-geist-mono), monospace",
                              fontSize: "0.75rem",
                              color: "#F2F4F7",
                            }}
                          >
                            {link.from} {link.bidirectional ? "↔" : "→"}{" "}
                            {link.to}
                          </Typography>
                          <Typography
                            sx={{ fontSize: "0.75rem", color: "#8E95A0" }}
                          >
                            {link.label}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>

                <Box sx={{ p: 3 }}>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      color: "#8E95A0",
                      mb: 1,
                    }}
                  >
                    Notes
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      pl: 2,
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                    }}
                  >
                    {selectedCluster.notes.map((note) => (
                      <Typography
                        key={note}
                        component="li"
                        variant="body2"
                        sx={{
                          color: "#C8CDD5",
                          fontSize: "0.8125rem",
                          lineHeight: 1.55,
                        }}
                      >
                        {note}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              </>
            )}

            {/* Always show sibling nodes list when viewing an individual node */}
            {selectedNode && clusterNodes.length > 1 && (
              <Box sx={{ p: 3 }}>
                <Typography
                  sx={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: "0.75rem",
                    color: "#8E95A0",
                    mb: 1.5,
                  }}
                >
                  Other blocks in {selectedCluster.label}
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {clusterNodes.map((n) => {
                    const active = n.nodeId === selectedNode.nodeId;
                    return (
                      <Box
                        key={n.nodeId}
                        component="button"
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSelectNode(n)}
                        sx={{
                          px: 1.5,
                          py: 0.5,
                          minHeight: 32,
                          fontFamily: "var(--font-geist-mono), monospace",
                          fontSize: "0.75rem",
                          border: "1px solid",
                          borderColor: active ? "#4C8DFF" : "#22262C",
                          bgcolor: active ? "#16191D" : "#0A0B0D",
                          color: active ? "#F2F4F7" : "#8E95A0",
                          transition: `border-color 150ms ${EASE}, color 150ms ${EASE}`,
                          "&:hover": {
                            borderColor: "#4C8DFF",
                            color: "#F2F4F7",
                          },
                        }}
                      >
                        {n.label}
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            )}
          </Box>
        )}
      </Box>

      {/* Mobile Legend + Selected Details */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          flexDirection: "column",
          borderBottom: "1px solid #22262C",
          bgcolor: "#101215",
        }}
      >
        <Box
          sx={{
            px: 2,
            py: 1,
            borderBottom: "1px solid #22262C",
            bgcolor: "#0A0B0D",
          }}
        >
          <Typography
            sx={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.75rem",
              color: "#8E95A0",
            }}
          >
            Drag to orbit · Pinch to zoom · Tap any block
          </Typography>
        </Box>

        <Box
          sx={{
            px: 2,
            py: 0.75,
            borderBottom: "1px solid #22262C",
            bgcolor: "#0A0B0D",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Typography
            sx={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.75rem",
              color: "#8E95A0",
            }}
          >
            Drag to orbit · Pinch to zoom · Tap any block
          </Typography>
          <Button
            type="button"
            size="small"
            startIcon={<RestartAltIcon sx={{ fontSize: "16px !important" }} />}
            onClick={handleResetView}
            sx={{
              color: "#C8CDD5",
              fontSize: "0.75rem",
              minHeight: 36,
              borderRadius: 0,
              px: 1,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            Reset
          </Button>
        </Box>

        <Box sx={{ borderBottom: "1px solid #22262C" }}>
          <Box
            component="button"
            type="button"
            aria-expanded={showFailover}
            aria-label={
              showFailover ? "Hide failover test" : "Show failover test"
            }
            onClick={() => setShowFailover((v) => !v)}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              px: 2,
              py: 1.5,
              minHeight: 44,
              color: "#C8CDD5",
              "&:hover": { bgcolor: "#16191D" },
            }}
          >
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.5 }}>
              <Typography
                sx={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.75rem",
                  color: "inherit",
                }}
              >
                Failover test
              </Typography>
              <Typography
                className="tabular-nums"
                sx={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "0.75rem",
                  color: failoverStatus.color,
                }}
              >
                {failoverStatus.text}
              </Typography>
            </Box>
            {showFailover ? (
              <KeyboardArrowDownIcon sx={{ fontSize: 20, color: "#8E95A0" }} />
            ) : (
              <KeyboardArrowUpIcon sx={{ fontSize: 20, color: "#8E95A0" }} />
            )}
          </Box>
          {showFailover && (
            <Box sx={{ px: 2, pb: 2 }}>{renderFailoverBody(36)}</Box>
          )}
        </Box>

        <Box sx={{ borderBottom: "1px solid #22262C" }}>
          <Box
            component="button"
            type="button"
            aria-expanded={showLegend}
            aria-label={showLegend ? "Hide legend" : "Show legend"}
            onClick={() => setShowLegend((v) => !v)}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              px: 2,
              py: 1.5,
              minHeight: 44,
              color: "#C8CDD5",
              "&:hover": { bgcolor: "#16191D" },
            }}
          >
            <Typography
              sx={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.75rem",
                color: "inherit",
              }}
            >
              Legend
            </Typography>
            {showLegend ? (
              <KeyboardArrowDownIcon sx={{ fontSize: 20, color: "#8E95A0" }} />
            ) : (
              <KeyboardArrowUpIcon sx={{ fontSize: 20, color: "#8E95A0" }} />
            )}
          </Box>
          {showLegend && (
            <Box
              sx={{
                px: 2,
                pb: 2,
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 1.5,
              }}
            >
              {topology.legend.map((item) => (
                <Box
                  key={item.label}
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <LegendSwatch swatch={item.swatch} />
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      color: "#C8CDD5",
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}
        </Box>

        {selectedCluster && (
          <Box sx={{ p: 2 }}>
            <Typography
              sx={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.75rem",
                color: "#4C8DFF",
                mb: 0.5,
              }}
            >
              {selectedNode
                ? `${selectedCluster.label} / ${selectedNode.sizeClass}`
                : selectedCluster.environment}
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-geist), sans-serif",
                fontSize: "1.25rem",
                fontWeight: 500,
                color: "#F2F4F7",
                mb: 0.5,
              }}
            >
              {selectedNode ? selectedNode.label : selectedCluster.label}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#C8CDD5", fontSize: "0.875rem", mb: 2 }}
            >
              {selectedNode ? selectedNode.description : selectedCluster.summary}
            </Typography>

            {clusterNodes.length > 0 && (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
                {clusterNodes.map((n) => {
                  const active = selectedNode?.nodeId === n.nodeId;
                  return (
                    <Box
                      key={n.nodeId}
                      component="button"
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectNode(n)}
                      sx={{
                        px: 1.5,
                        py: 0.5,
                        minHeight: 36,
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.75rem",
                        border: "1px solid",
                        borderColor: active ? "#4C8DFF" : "#22262C",
                        bgcolor: active ? "#16191D" : "#0A0B0D",
                        color: active ? "#F2F4F7" : "#C8CDD5",
                      }}
                    >
                      {n.label}
                    </Box>
                  );
                })}
              </Box>
            )}

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {(selectedNode ? selectedNode.stack : selectedCluster.components).map(
                (comp) => (
                  <Chip
                    key={comp}
                    label={comp}
                    size="small"
                    sx={{
                      bgcolor: "#0A0B0D",
                      color: "#F2F4F7",
                      borderColor: "#343A44",
                    }}
                  />
                )
              )}
            </Box>
          </Box>
        )}
      </Box>

      {/* Architecture Notes Footer Band */}
      <Box sx={{ width: "100%", bgcolor: "#0A0B0D" }}>
        <Box
          sx={{
            maxWidth: "1200px",
            mx: "auto",
            px: { xs: 2, sm: 3, md: 4 },
            py: 3,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: "#C8CDD5",
              fontSize: "0.9375rem",
              lineHeight: 1.6,
              maxWidth: "78ch",
            }}
          >
            {topology.overview}
          </Typography>
          {topology.outcome && (
            <Typography
              variant="body2"
              sx={{
                color: "#C8CDD5",
                fontSize: "0.9375rem",
                lineHeight: 1.6,
                maxWidth: "74ch",
                pl: 2,
                borderLeft: "2px solid #4C8DFF",
              }}
            >
              {topology.outcome}
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
};
