import Image from "next/image";
import type { ProjectSection } from "../../data/project-section";
import type { Project } from "../../data/projects";
import styles from "./ProjectPreview.module.css";

export default function ProjectPreview({ project }: { project: Project }) {
  const sections: ProjectSection[] = project.sections;
  const screenshots = sections.flatMap(section => section.screenshots ?? []);

  return (
    <div className={styles.preview}>
      {project.slug === "sanguine" ? (
        <Image
          src="/projects/sanguine/174639.png"
          alt="Sanguine midgame with red and blue cards on the board and Red’s five-card hand below."
          fill
          sizes="(max-width: 760px) 90vw, 33vw"
          className={styles.game}
        />
      ) : screenshots.map(({ src, alt, width, height, focusLeft }) => (
        <Image key={src} src={src} alt={alt} width={width} height={height}
          className={screenshots.length === 1 ? undefined : focusLeft ? styles.terminal : styles.board} unoptimized />
      ))}
    </div>
  );
}
