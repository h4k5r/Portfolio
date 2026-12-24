import React from "react";
import Link from "next/link";
import { ClusterDrawing } from "@/components/preview/ClusterDrawing";
import { PreviewContent } from "@/components/preview/PreviewContent";
import { portfolioData } from "@/data/portfolioData";
import styles from "./drawing.module.css";

const NOTES = [
  {
    id: "main",
    name: "prod-main",
    text: "Runs production day to day on eight nodes, with Kubeadm, Cilium and Longhorn.",
  },
  {
    id: "infra",
    name: "infra",
    text: "Deploys to the other four clusters and watches them, using ArgoCD, GitHub runners, Vault and the LGTM stack.",
  },
  {
    id: "backup",
    name: "prod-backup",
    text: "One node running MicroK8s. I kept it simple so there is less to manage in a crisis.",
  },
  {
    id: "proxy",
    name: "prod-proxy",
    text: "Sends requests to main, or to backup when main is down.",
  },
] as const;

const LEADERS = [
  "-405,10 -350,10 -246,112",
  "300,10 245,10 152,62",
  "-606,492 -606,420 -548,350",
  "-60,500 -60,384 -278,384",
];

export default function DrawingPreview() {
  const { name, linkedin, cvUrl, location } = portfolioData.personal;

  return (
    <main className={styles.page}>
      <header className={styles.masthead}>
        <h1>{name}</h1>
        <p>
          Platform engineer. I design Kubernetes platforms that stay easy to
          run on a bad day.
        </p>
      </header>

      <div className={styles.sheet}>
        <div className={styles.stage}>
          <ClusterDrawing
            title="Drawing of five Kubernetes clusters: one infra cluster, and a main and backup cluster each for production and development"
            notedLabelClassName={styles.notedLabel}
            viewBox="-640 -110 1280 740"
          >
            <g className={styles.leaders} aria-hidden="true">
              {LEADERS.map((points) => (
                <polyline key={points} points={points} />
              ))}
            </g>
          </ClusterDrawing>
        </div>

        <dl className={styles.notes}>
          {NOTES.map((note) => (
            <div key={note.id} data-note={note.id}>
              <dt>{note.name}</dt>
              <dd>{note.text}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.titleBlock}>
          <p>Five-cluster platform</p>
          <p>{location}</p>
          <Link href="/systems/self-managed-k8s">Break it in 3D</Link>
          <a href={linkedin}>LinkedIn</a>
          <a href={cvUrl} download>
            Download CV
          </a>
        </div>
      </div>

      <PreviewContent styles={styles} />
    </main>
  );
}
