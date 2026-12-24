"use client";

import React, { useState } from "react";
import { ClusterDrawing, type PartId } from "@/components/preview/ClusterDrawing";
import { PreviewContent } from "@/components/preview/PreviewContent";
import { WorkThumbnail } from "@/components/preview/WorkThumbnails";
import { portfolioData } from "@/data/portfolioData";
import styles from "./failover.module.css";

const PART_NOTES: Record<PartId, string> = {
  infra:
    "Deploys to the other four clusters and watches them, using ArgoCD, GitHub runners, Vault and the LGTM stack.",
  "prod-main":
    "Runs production day to day on eight nodes, with Kubeadm, Cilium and Longhorn.",
  "prod-backup":
    "One node running MicroK8s. I kept it simple so there is less to manage in a crisis.",
  "prod-proxy": "Sends requests to main, or to backup when main is down.",
  "dev-main":
    "Eight nodes for development, built the same way as production.",
  "dev-backup": "One MicroK8s node, matching the production backup.",
  "dev-proxy": "Sends development traffic to main, or to backup.",
};

const THUMBNAILS = {
  "self-managed-k8s": <WorkThumbnail slug="self-managed-k8s" />,
  "ha-cluster-evaluation": <WorkThumbnail slug="ha-cluster-evaluation" />,
};

export default function FailoverPreview() {
  const [isMainDown, setIsMainDown] = useState(false);
  const [selected, setSelected] = useState<PartId>("prod-main");
  const { name, linkedin, cvUrl } = portfolioData.personal;

  const toggleMain = () => {
    setIsMainDown(!isMainDown);
    // Point the note at whichever cluster is now serving production.
    setSelected(isMainDown ? "prod-main" : "prod-backup");
  };

  return (
    <main className={styles.page}>
      <header className={styles.masthead}>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#tools">Tools</a>
          <a href="#certifications">Certifications</a>
        </nav>
      </header>

      <div className={styles.hero}>
        <div className={styles.intro}>
          <h1>{name}</h1>
          <p>
            Platform engineer. I build Kubernetes platforms, and I plan for the
            day they break.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href={cvUrl} download>
              Download CV
            </a>
            <a href={linkedin}>Message me on LinkedIn</a>
          </div>
        </div>

        <div className={styles.stage}>
          <ClusterDrawing
            className={styles.drawing}
            title="Five Kubernetes clusters. Select a part to see what it does."
            down={isMainDown ? ["prod-main"] : []}
            traffic={isMainDown ? "backup" : "main"}
            selected={selected}
            onSelect={setSelected}
          />
          <p className={styles.partNote} aria-live="polite">
            <code>{selected}</code> {PART_NOTES[selected]}
          </p>
          <div className={styles.simulation}>
            <button type="button" onClick={toggleMain}>
              {isMainDown ? "Restore prod-main" : "Take down prod-main"}
            </button>
            <p role="status">
              Simulated traffic is on{" "}
              <code>{isMainDown ? "prod-backup" : "prod-main"}</code>.
            </p>
          </div>
        </div>
      </div>

      <PreviewContent styles={styles} thumbnails={THUMBNAILS} />
    </main>
  );
}
