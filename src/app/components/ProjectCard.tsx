import { Fragment } from "react";
import Link from "next/link";
import type { Project } from "../../data/projects";
import styles from "../home.module.css";

type Props = {
  project: Project;
  title?: string;
  description: string;
  showDate?: boolean;
  caption?: string;
  children?: React.ReactNode;
};

export default function ProjectCard({
  project, title = project.title, description, showDate, caption, children,
}: Props) {
  const context = "context" in project ? project.context : project.category;
  const semester = showDate && context?.match(/\b(?:Fall|Spring|Summer|Winter) \d{4}\b/)?.[0];

  return (
    <Link href={`/projects/${project.slug}`} className={styles.featuredProject} aria-label={title}>
      {children && (
        <figure>
          <div className={styles.projectImage}>{children}</div>
          {caption && <figcaption className={styles.projectCaption}>{caption}</figcaption>}
        </figure>
      )}
      <div>
        <h3>{title}</h3>
        {"status" in project && (
          <p className={styles.projectSemester}>{project.status}{showDate && ` · ${project.started}`}</p>
        )}
        {semester && <p className={styles.projectSemester}>{semester}</p>}
        <p className={styles.projectDescription}>{description}</p>
      </div>
      <p className={styles.projectTechnologies}>
        {showDate ? project.tags.map((tag, index) => (
          <Fragment key={tag}>
            {index > 0 && " · "}<span>{tag}</span>
          </Fragment>
        )) : project.tags.join(" · ")}
      </p>
    </Link>
  );
}
