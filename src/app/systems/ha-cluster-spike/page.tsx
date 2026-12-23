import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ClusterExplorerView } from "@/components/ClusterExplorer3D/ClusterExplorerView";

export const metadata: Metadata = {
  title: "Multi-cluster HA failover evaluation | 3D Topology",
  description:
    "Interactive 3D view of the 3-cluster HA evaluation spike spanning OpenStack, Proxmox, and Hyper-V with Cilium Cluster Mesh and HAProxy.",
};

export default function HaClusterSpikePage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0A0B0D" }} />}>
      <ClusterExplorerView slug="ha-cluster-spike" />
    </Suspense>
  );
}
