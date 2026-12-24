import React from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolioData";

/** Everything below the hero. Each design passes its own CSS module. */
export const PreviewContent: React.FC<{
  styles: Readonly<Record<string, string>>;
  /** Small visuals for the lead projects, keyed by project id. */
  thumbnails?: Readonly<Record<string, React.ReactNode>>;
}> = ({ styles, thumbnails }) => {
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

  return (
    <>
      <section id="work" className={styles.section} aria-labelledby="work-title">
        <h2 id="work-title">Selected work</h2>
        <div className={styles.leadProjects}>
          {[platform, evaluation].map((project) => (
            <article key={project.id}>
              {thumbnails?.[project.id]}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className={styles.link} href={`/systems/${project.id}`}>
                Explore it in 3D
              </Link>
            </article>
          ))}
        </div>
        <div className={styles.otherProjects}>
          {otherProjects.map((project) => (
            <article key={project.id}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="experience"
        className={styles.section}
        aria-labelledby="experience-title"
      >
        <h2 id="experience-title">Experience</h2>
        {experience.map((job) => (
          <article
            key={job.id}
            className={job.isCurrent ? styles.currentJob : styles.job}
          >
            <header>
              <h3>{job.role}</h3>
              <p>{job.company}</p>
              <p>{job.period}</p>
              {job.payrollTitle && <p>Payroll title: {job.payrollTitle}</p>}
            </header>
            <dl>
              {job.description.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </section>

      <section id="tools" className={styles.section} aria-labelledby="tools-title">
        <h2 id="tools-title">Tools</h2>
        <dl className={styles.tools}>
          {architectureLayers
            .filter((layer) => layer.id !== "workloads")
            .map((layer) => (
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
      </section>

      <section
        id="certifications"
        className={styles.section}
        aria-labelledby="certifications-title"
      >
        <h2 id="certifications-title">Certifications and education</h2>
        <div className={styles.credentials}>
          <div>
            <h3>
              <a className={styles.link} href={kubestronaut.credlyUrl}>
                {kubestronaut.name}
              </a>
            </h3>
            <p>Awarded for holding all five of these at once.</p>
            <ul>
              {exams.map((exam) => (
                <li key={exam.name}>
                  <a className={styles.link} href={exam.credlyUrl}>
                    {exam.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            {education.map((item) => (
              <article key={item.institution}>
                <h3>{item.degree}</h3>
                <p>
                  {item.institution}, {item.period}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className={styles.footer}>
        <h2>Get in touch</h2>
        <p>LinkedIn is the fastest way to reach me.</p>
        <p>
          <a className={styles.link} href={personal.linkedin}>
            Message me on LinkedIn
          </a>
          <a className={styles.link} href={personal.cvUrl} download>
            Download CV
          </a>
        </p>
      </footer>
    </>
  );
};
