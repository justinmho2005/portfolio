import Image from "next/image";
import Link from "next/link";
import type { Project } from "../../data/projects";
import styles from "../home.module.css";

export type FeaturedProjectVisual =
  | { type: "image"; src: string; alt: string; caption: string }
  | { type: "placeholder"; label: string; description: string };

export default function FeaturedProjectCard({
  project,
  visual,
}: {
  project: Project;
  visual: FeaturedProjectVisual;
}) {
  const href = `/projects/${project.slug}`;

  return (
    <Link href={href} className={styles.featuredProject} aria-label={`Read the ${project.title} case study`}>
      <div className={styles.projectVisual}>
        {visual.type === "image" ? (
          <Image
            src={visual.src}
            alt={visual.alt}
            fill
            sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 30vw"
            className={styles.projectImage}
          />
        ) : (
          <span className={styles.projectPlaceholder}>
            <span>{visual.label}</span>
            <span>{visual.description}</span>
          </span>
        )}
      </div>
      {visual.type === "image" && <p className={styles.projectCaption}>{visual.caption}</p>}
      <div className={styles.projectCopy}>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <p className={styles.projectTechnologies}>{project.tags.slice(0, 2).join(" · ")}</p>
      </div>
    </Link>
  );
}
