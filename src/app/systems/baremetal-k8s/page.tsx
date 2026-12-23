import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ClusterExplorerView } from "@/components/ClusterExplorer3D/ClusterExplorerView";

export const metadata: Metadata = {
  title: "Bare-metal Kubernetes & GitOps platform | 3D Topology",
  description:
    "Interactive 3D view of the 5 single-zone Kubernetes clusters (infra, prod-main, prod-backup, dev-main, dev-backup) at UKRI STFC (ISIS).",
};

export default function BaremetalK8sPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0A0B0D" }} />}>
      <ClusterExplorerView slug="baremetal-k8s" />
    </Suspense>
  );
}
