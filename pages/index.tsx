import type { NextPage } from "next";
import Image from "next/image";
import Link from "next/link";
import Layout from "../components/Layout";
import styles from "../styles/home.module.scss";
import { projects, projectNumber, typeLabel } from "../data/projects";
import { profile, experiences, focusAreas, skills } from "../data/profile";

const numbered = projects.map((project, index) => ({
  project,
  number: projectNumber(index),
}));
const featured = numbered.filter(({ project }) => project.featured);
const others = numbered.filter(({ project }) => !project.featured);

const Home: NextPage = () => {
  return (
    <Layout
      title={`${profile.name} | Fullstack Software Engineer`}
      description={profile.intro}
    >
      <section className={`${styles.wrap} ${styles.hero}`}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          {profile.status}
        </div>
        <h1 className={styles.h1}>
          {profile.headline.replace(/\.$/, "")}
          <span className={styles.accent}>.</span>
        </h1>
        <p className={styles.lead}>
          {profile.name}. {profile.intro}
        </p>
        <div className={styles.actions}>
          <a href="#work" className={`${styles.btn} ${styles.btnPrimary}`}>
            See selected work <span aria-hidden="true">↓</span>
          </a>
          <a
            href={profile.socials[0].href}
            target="_blank"
            rel="noreferrer"
            className={`${styles.btn} ${styles.btnGhost}`}
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section id="work" className={styles.work}>
        <div className={`${styles.wrap} ${styles.workInner}`}>
          <div className={styles.sectionHead}>
            <h2 className={styles.h2}>Selected work</h2>
            <span className={styles.count}>
              01 — {projectNumber(featured.length - 1)}
            </span>
          </div>

          {featured.map(({ project, number }) => (
            <article key={project.slug} className={styles.project}>
              <div className={styles.visual}>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 960px) 100vw, 560px"
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  <div className={styles.tile} aria-hidden="true">
                    <span className={`${styles.eyebrow} ${styles.mono}`}>
                      {typeLabel(project)}
                    </span>
                    <span className={styles.tileNumber}>
                      {number}
                      <span className={styles.accent}>.</span>
                    </span>
                  </div>
                )}
              </div>
              <div className={styles.projectBody}>
                <div className={styles.projectMeta}>
                  <span className={styles.num}>{number}</span>
                  <span className={styles.kind}>{typeLabel(project)}</span>
                </div>
                <h3 className={styles.h3}>{project.title}</h3>
                <p className={styles.projectText}>{project.summary}</p>
                <ul className={styles.tags} aria-label="Technologies">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className={styles.links}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className={styles.textLink}
                  >
                    Read the case study →
                  </Link>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.textLink}
                    >
                      Visit live ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}

          {others.length > 0 && (
            <div>
              <div className={`${styles.eyebrow} ${styles.listHead}`}>
                Also built
              </div>
              {others.map(({ project, number }) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className={styles.row}
                >
                  <span className={styles.rowNum}>{number}</span>
                  <span className={styles.rowTitle}>{project.title}</span>
                  <span className={styles.rowSummary}>{project.summary}</span>
                  <span className={styles.rowStack}>
                    {project.technologies.slice(0, 3).join(" · ")}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="experience" className={styles.experience}>
        <div className={`${styles.wrap} ${styles.experienceInner}`}>
          <div className={styles.sectionHead}>
            <h2 className={styles.h2}>Experience</h2>
            <span className={styles.count}>2021 — now</span>
          </div>
          <div className={styles.jobs}>
            {experiences.map((job) => (
              <div key={job.company} className={styles.job}>
                <div className={styles.period}>{job.period}</div>
                <div className={styles.jobBody}>
                  <div className={styles.company}>
                    {job.company}
                    {job.detail && <span> ({job.detail})</span>}
                  </div>
                  <div className={styles.role}>{job.role}</div>
                  <p className={styles.jobDesc}>{job.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about">
        <div className={`${styles.wrap} ${styles.aboutInner}`}>
          <div className={styles.aboutTop}>
            <h2 className={styles.h2}>About</h2>
            <p className={styles.aboutText}>
              I work across the whole stack, from the mobile screen a customer
              taps to the services and clusters behind it. Most of my time goes
              to banking software, where a slow or broken release is never
              small.
            </p>
          </div>
          <div className={styles.focus}>
            {focusAreas.map((area, index) => (
              <div key={area.title} className={styles.focusItem}>
                <span className={styles.focusNum}>
                  {projectNumber(index)}
                </span>
                <h3 className={styles.focusTitle}>{area.title}</h3>
                <p className={styles.focusDesc}>{area.desc}</p>
              </div>
            ))}
          </div>
          <ul className={styles.skills} aria-label="Skills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.track}>
          {[0, 1].map((copy) => (
            <span key={copy}>
              Let&apos;s build something reliable ✺ Have a project in mind? ✺
              Let&apos;s build something reliable ✺ Have a project in mind? ✺
            </span>
          ))}
        </div>
      </div>

      <section id="contact">
        <div className={`${styles.wrap} ${styles.contactInner}`}>
          <span className={styles.eyebrow}>Contact</span>
          <h2 className={styles.contactTitle}>
            Have a project
            <br />
            in mind?
          </h2>
          <a href={`mailto:${profile.email}`} className={styles.mail}>
            {profile.email} ↗
          </a>
          <div className={styles.socials}>
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className={styles.social}
              >
                {social.label} ↗
              </a>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
