import type { NextPage, GetStaticProps, GetStaticPaths } from "next";
import Image from "next/image";
import Link from "next/link";
import Layout from "../../components/Layout";
import styles from "../../styles/project-detail.module.scss";
import {
  projects,
  projectNumber,
  shortRole,
  typeLabel,
  type Project,
} from "../../data/projects";
import { profile } from "../../data/profile";

interface ProjectDetailProps {
  project: Project;
  number: string;
  next: { slug: string; title: string; number: string };
}

const ProjectDetail: NextPage<ProjectDetailProps> = ({ project, number, next }) => {
  const roleDetail = project.role.split(" - ").slice(1).join(" - ") || project.role;
  const chapters = [
    { title: "The problem", body: <p>{project.problem}</p> },
    { title: "My role", body: <p>{roleDetail}</p> },
    {
      title: "Built with",
      body: (
        <ul className={styles.tags}>
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      ),
    },
    { title: "The solution", body: <p>{project.solution}</p> },
    {
      title: "Result & impact",
      body: (
        <>
          <p>{project.result}</p>
          <p>{project.impact}</p>
        </>
      ),
    },
  ];

  return (
    <Layout
      title={`${project.title} | ${profile.name}`}
      description={project.summary}
    >
      <div className={styles.wrap}>
        <Link href="/#work" className={styles.back}>
          <span aria-hidden="true">←</span> All work
        </Link>
      </div>

      <section className={`${styles.wrap} ${styles.titleBlock}`}>
        <div className={styles.kicker}>
          <span className={styles.num}>{number}</span>
          <span className={styles.kind}>{typeLabel(project)}</span>
        </div>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.lead}>{project.overview}</p>
      </section>

      <div className={styles.wrap}>
        <dl className={styles.meta}>
          <div className={styles.metaItem}>
            <dt className={styles.eyebrow}>Role</dt>
            <dd>{shortRole(project)}</dd>
          </div>
          <div className={styles.metaItem}>
            <dt className={styles.eyebrow}>Type</dt>
            <dd>{project.type}</dd>
          </div>
          <div className={styles.metaItem}>
            <dt className={styles.eyebrow}>Live</dt>
            <dd>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.metaLink}
                >
                  {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗
                </a>
              ) : (
                "Not public"
              )}
            </dd>
          </div>
        </dl>
      </div>

      <section className={`${styles.wrap} ${styles.hero}`}>
        <div className={styles.heroPanel}>
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 1200px) 100vw, 1136px"
              style={{ objectFit: "cover" }}
              priority
            />
          ) : (
            <div className={styles.heroTile} aria-hidden="true">
              <span className={styles.eyebrow}>{typeLabel(project)}</span>
              <span className={styles.heroNumber}>
                {number}
                <span className={styles.accent}>.</span>
              </span>
            </div>
          )}
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.story}`}>
        {chapters.map((chapter, index) => (
          <div key={chapter.title} className={styles.chapter}>
            <h2 className={styles.chapterTitle}>
              <span className={styles.letter}>
                {String.fromCharCode(65 + index)}
              </span>
              {chapter.title}
            </h2>
            <div className={styles.chapterBody}>{chapter.body}</div>
          </div>
        ))}
      </section>

      <Link href={`/projects/${next.slug}`} className={styles.next}>
        <div className={`${styles.wrap} ${styles.nextInner}`}>
          <div>
            <span className={styles.nextLabel}>Next project · {next.number}</span>
            <span className={styles.nextTitle}>{next.title}</span>
          </div>
          <span className={styles.nextArrow} aria-hidden="true">
            →
          </span>
        </div>
      </Link>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = () => ({
  paths: projects.map((project) => ({ params: { slug: project.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ProjectDetailProps> = ({ params }) => {
  const index = projects.findIndex((p) => p.slug === params?.slug);
  if (index === -1) {
    return { notFound: true };
  }

  const nextIndex = (index + 1) % projects.length;

  return {
    props: {
      project: projects[index],
      number: projectNumber(index),
      next: {
        slug: projects[nextIndex].slug,
        title: projects[nextIndex].title,
        number: projectNumber(nextIndex),
      },
    },
    revalidate: 3600,
  };
};

export default ProjectDetail;
