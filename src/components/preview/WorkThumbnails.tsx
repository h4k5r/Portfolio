"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { ClusterTopologySpec } from "@/data/clusterTopologies";
import styles from "./WorkThumbnails.module.css";

const ClusterThumbnail3D = dynamic(
  () =>
    import("@/components/ClusterExplorer3D/ClusterThumbnail3D").then(
      (mod) => mod.ClusterThumbnail3D
    ),
  { ssr: false }
);

/** Fills the frame at every width without cutting off a cluster. */
const ZOOM: Record<ClusterTopologySpec["slug"], number> = {
  "self-managed-k8s": 1.65,
  "ha-cluster-evaluation": 1.5,
};

/**
 * The live site's 3D scene. It tilts with the pointer and opens the explorer.
 * Hidden from the keyboard and screen readers because the "Explore it in 3D"
 * link below it goes to the same page.
 */
export const WorkThumbnail: React.FC<{ slug: ClusterTopologySpec["slug"] }> = ({
  slug,
}) => (
  <Link
    href={`/systems/${slug}`}
    className={styles.thumbnail}
    tabIndex={-1}
    aria-hidden="true"
  >
    <ClusterThumbnail3D slug={slug} zoom={ZOOM[slug]} />
  </Link>
);
