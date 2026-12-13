import ProjectPreview from "./ProjectPreview";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "../../data/projects";

export type ProjectCardVisual =
  | { type: "preview"; caption: string }
  | { type: "image"; src: string; alt: string; caption: string }
  | { type: "placeholder"; label: string; description: string };

export default function ProjectCard({ project, index, visual }: { project: Project; index: number; visual?: ProjectCardVisual }) {
  return (
    <article className="project-item">
      <div className="project-card__label"><span>{String(index + 1).padStart(2, "0")}</span><span>{project.category}</span></div>
      {visual?.type === "preview" ? (
        <Link href={`/projects/${project.slug}`} aria-label={`View ${project.title}: ${visual.caption}`}>
          <ProjectPreview project={project} />
        </Link>
      ) : visual && <Link href={`/projects/${project.slug}`} className="project-card__visual" aria-label={`View ${project.title}`}>
        {visual.type === "image" ? (
          <>
            <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 30vw" className="project-card__image" />
            <span className="project-card__caption">{visual.caption}</span>
          </>
        ) : (
          <span className="project-card__placeholder">
            <span>{visual.label}</span>
            <span>{visual.description}</span>
          </span>
        )}
      </Link>}
      <div className="project-item__info">
        <h3>{project.title}</h3><p>{project.summary}</p>
        <div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <Link className="project-card__link" href={`/projects/${project.slug}`} aria-label={`View project: ${project.title}`}>View Project <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}

