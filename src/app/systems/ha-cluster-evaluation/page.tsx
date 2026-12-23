import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ClusterExplorerView } from "@/components/ClusterExplorer3D/ClusterExplorerView";
import { SITE_NAME } from "@/data/site";

const title = "Multi-cluster HA failover evaluation | 3D Topology";
const description =
  "Interactive 3D view of the 3-cluster HA evaluation spanning OpenStack, Proxmox, and Hyper-V with Cilium Cluster Mesh and HAProxy.";
const path = "/systems/ha-cluster-evaluation";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    siteName: SITE_NAME,
    locale: "en_GB",
    type: "website",
    images: "/opengraph-image",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: "/opengraph-image",
  },
};

export default function HaClusterEvaluationPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0A0B0D" }} />}>
      <ClusterExplorerView key="ha-cluster-evaluation" slug="ha-cluster-evaluation" />
    </Suspense>
  );
}
