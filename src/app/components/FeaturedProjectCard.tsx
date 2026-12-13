import ProjectPreview from "./ProjectPreview";
import Link from "next/link";
import type { Project } from "../../data/projects";
import styles from "../home.module.css";

export default function FeaturedProjectCard({
  project,
  visual,
}: {
  project: Project;
  visual: { caption: string };
}) {
  const href = `/projects/${project.slug}`;

  return (
    <Link href={href} className={styles.featuredProject} aria-label={`Read the ${project.title} case study`}>
      <ProjectPreview project={project} />
      <p className={styles.projectCaption}>{visual.caption}</p>
      <div className={styles.projectCopy}>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <p className={styles.projectTechnologies}>{project.tags.join(" · ")}</p>
      </div>
    </Link>
  );
}
