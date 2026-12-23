import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ClusterExplorerView } from "@/components/ClusterExplorer3D/ClusterExplorerView";
import { SITE_NAME } from "@/data/site";

const title = "Bare-metal Kubernetes & GitOps platform | 3D Topology";
const description =
  "Interactive 3D view of the 5 single-zone Kubernetes clusters (infra, prod-main, prod-backup, dev-main, dev-backup) at UKRI STFC (ISIS).";
const path = "/systems/baremetal-k8s";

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

export default function BaremetalK8sPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0A0B0D" }} />}>
      <ClusterExplorerView key="baremetal-k8s" slug="baremetal-k8s" />
    </Suspense>
  );
}
