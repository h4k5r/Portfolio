"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { PartId } from "@/components/preview/ClusterDrawing";
import { useDeck } from "@/components/preview/immersive/useDeck";
import { STOP_IDS, type StopId } from "@/components/preview/immersive/world";
import { portfolioData } from "@/data/portfolioData";
import styles from "./immersive.module.css";

const ImmersiveScene = dynamic(
  () =>
    import("@/components/preview/immersive/ImmersiveScene").then(
      (mod) => mod.ImmersiveScene
    ),
  { ssr: false }
);

const PART_NOTES: Record<PartId, string> = {
  infra:
    "Deploys to the other four clusters and watches them, using ArgoCD, GitHub runners, Vault and the LGTM stack.",
  "prod-main":
    "Runs production day to day on eight nodes, with Kubeadm, Cilium and Longhorn.",
  "prod-backup":
    "One node running MicroK8s. I kept it simple so there is less to manage in a crisis.",
  "prod-proxy": "Sends requests to main, or to backup when main is down.",
  "dev-main": "Eight nodes for development, built the same way as production.",
  "dev-backup": "One MicroK8s node, matching the production backup.",
  "dev-proxy": "Sends development traffic to main, or to backup.",
};

const {
  architectureLayers,
  certifications,
  education,
  experience,
  foundations,
  personal,
  projects,
} = portfolioData;
const [platform, evaluation, ...otherProjects] = projects;
const [kubestronaut, ...exams] = certifications;
const [currentJob, placement, firstJob] = experience;
const layers = architectureLayers.filter((layer) => layer.id !== "workloads");

/** The current role is too long for one screen, so it gets two. */
const CURRENT_JOB_SPLIT = 3;

const TITLES: Record<StopId, string> = {
  home: "Start",
  work: "Selected work",
  evaluation: "HA failover evaluation",
  "other-work": "Other work",
  experience: "Experience",
  "experience-more": "More from this role",
  "experience-2": placement.role,
  "experience-3": firstJob.role,
  tools: "Tools",
  certifications: "Certifications and education",
  contact: "Get in touch",
};

const NAV: Array<{ label: string; id: StopId; covers: StopId[] }> = [
  { label: "Work", id: "work", covers: ["work", "evaluation", "other-work"] },
  {
    label: "Experience",
    id: "experience",
    covers: ["experience", "experience-more", "experience-2", "experience-3"],
  },
  { label: "Tools", id: "tools", covers: ["tools"] },
  { label: "Certifications", id: "certifications", covers: ["certifications"] },
  { label: "Contact", id: "contact", covers: ["contact"] },
];

type Job = (typeof experience)[number];

const JobHeading: React.FC<{ job: Job }> = ({ job }) => (
  <>
    <h3>{job.role}</h3>
    <p className={styles.meta}>{job.company}</p>
    <p className={styles.meta}>{job.period}</p>
    {job.payrollTitle && (
      <p className={styles.meta}>Payroll title: {job.payrollTitle}</p>
    )}
  </>
);

const JobDetails: React.FC<{ items: Job["description"] }> = ({ items }) => (
  <dl>
    {items.map((item) => (
      <div key={item.label}>
        <dt>{item.label}</dt>
        <dd>{item.text}</dd>
      </div>
    ))}
  </dl>
);

const Highlights: React.FC<{ project: (typeof projects)[number] }> = ({
  project,
}) => (
  <>
    <p>{project.description}</p>
    <ul>
      {project.highlights.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </>
);

export default function ImmersivePreview() {
  const { active, goTo } = useDeck(STOP_IDS);
  const [isMainDown, setIsMainDown] = useState(false);
  const [selected, setSelected] = useState<PartId>("prod-main");
  const stop = STOP_IDS[active];
  const next = STOP_IDS[active + 1];

  const toggleMain = () => {
    setIsMainDown(!isMainDown);
    // Point the note at whichever cluster is now serving production.
    setSelected(isMainDown ? "prod-main" : "prod-backup");
  };

  const trafficControl = (
    <div className={styles.console}>
      <p className={styles.note} aria-live="polite">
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
  );

  const panels: Record<StopId, React.ReactNode> = {
    home: (
      <>
        <h1>{personal.name}</h1>
        <p className={styles.lead}>
          Platform engineer. I build Kubernetes platforms, and I plan for the
          day they break.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href={personal.cvUrl} download>
            Download CV
          </a>
          <a href={personal.linkedin}>Message me on LinkedIn</a>
        </div>
        {trafficControl}
      </>
    ),
    work: (
      <>
        <h2>Selected work</h2>
        <h3>{platform.title}</h3>
        <Highlights project={platform} />
        <Link className={styles.link} href={`/systems/${platform.id}`}>
          Explore this platform
        </Link>
      </>
    ),
    evaluation: (
      <>
        <h2>{evaluation.title}</h2>
        <Highlights project={evaluation} />
        <Link className={styles.link} href={`/systems/${evaluation.id}`}>
          Explore this evaluation
        </Link>
      </>
    ),
    "other-work": (
      <>
        <h2>Other work</h2>
        <div className={styles.otherProjects}>
          {otherProjects.map((project) => (
            <article key={project.id}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </>
    ),
    experience: (
      <>
        <h2>Experience</h2>
        <JobHeading job={currentJob} />
        <JobDetails items={currentJob.description.slice(0, CURRENT_JOB_SPLIT)} />
      </>
    ),
    "experience-more": (
      <>
        <JobHeading job={currentJob} />
        <JobDetails items={currentJob.description.slice(CURRENT_JOB_SPLIT)} />
      </>
    ),
    "experience-2": (
      <>
        <JobHeading job={placement} />
        <JobDetails items={placement.description} />
      </>
    ),
    "experience-3": (
      <>
        <JobHeading job={firstJob} />
        <JobDetails items={firstJob.description} />
      </>
    ),
    tools: (
      <>
        <h2>Tools</h2>
        <dl>
          {/* Top layer first, in the same order as the stack beside it. */}
          {[...layers].reverse().map((layer) => (
            <div key={layer.id}>
              <dt>{layer.name}</dt>
              <dd>{layer.nodes.join(", ")}</dd>
            </div>
          ))}
          {foundations.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </>
    ),
    certifications: (
      <>
        <h2>Certifications and education</h2>
        <h3>
          <a className={styles.link} href={kubestronaut.credlyUrl}>
            {kubestronaut.name}
          </a>
        </h3>
        <p className={styles.meta}>Awarded for holding all five of these at once.</p>
        <ul>
          {exams.map((exam) => (
            <li key={exam.name}>
              <a className={styles.link} href={exam.credlyUrl}>
                {exam.name}
              </a>
            </li>
          ))}
        </ul>
        {education.map((item) => (
          <article key={item.institution} className={styles.education}>
            <h3>{item.degree}</h3>
            <p className={styles.meta}>
              {item.institution}, {item.period}
            </p>
          </article>
        ))}
      </>
    ),
    contact: (
      <>
        <h2>Get in touch</h2>
        <p>LinkedIn is the fastest way to reach me.</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={personal.linkedin}>
            Message me on LinkedIn
          </a>
          <a href={personal.cvUrl} download>
            Download CV
          </a>
        </div>
      </>
    ),
  };

  return (
    <div className={styles.page}>
      <ImmersiveScene
        stop={stop}
        isMainDown={isMainDown}
        selected={selected}
        onSelect={setSelected}
      />
      <div className={styles.shade} aria-hidden="true" />

      <header className={styles.masthead}>
        <nav aria-label="Main">
          {NAV.map(({ label, id, covers }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={covers.includes(stop) ? "true" : undefined}
              onClick={(event) => {
                event.preventDefault();
                goTo(STOP_IDS.indexOf(id));
              }}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {STOP_IDS.map((id, i) => (
          <section
            key={id}
            className={styles.panel}
            data-panel={id}
            data-active={i === active}
            aria-label={TITLES[id]}
            inert={i !== active}
          >
            <div className={styles.text} data-scroller>
              <div>{panels[id]}</div>
            </div>
          </section>
        ))}
      </main>

      <div className={styles.pager}>
        <button
          type="button"
          onClick={() => goTo(next ? active + 1 : 0)}
        >
          {next ? `Next: ${TITLES[next]}` : "Back to the start"}
        </button>
      </div>
    </div>
  );
}
