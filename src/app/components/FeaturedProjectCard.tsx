import ProjectPreview from "./ProjectPreview";
import ProjectCard from "./ProjectCard";
import type { Project } from "../../data/projects";

import { featuredPreviews as previews } from "../../data/featuredPreviews";

export default function FeaturedProjectCard({ project, showDate = false }: { project: Project; showDate?: boolean }) {
  return (
    <ProjectCard project={project} {...previews[project.slug]} showDate={showDate}>
      <ProjectPreview project={project} />
    </ProjectCard>
  );
}
