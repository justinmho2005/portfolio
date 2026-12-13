import ProjectPreview from "./ProjectPreview";
import ProjectCard from "./ProjectCard";
import type { Project } from "../../data/projects";

const previews: Record<string, { title: string; caption: string; description: string }> = {
  sanguine: {
    title: "Sanguine Strategy Game",
    caption: "Game interface during Red's turn",
    description: "A two-player strategy card game built in Java using object-oriented design, an MVC architecture, a Swing interface, and computer-controlled players.",
  },
  "mini-language-compiler": {
    title: "Mini-Language Interpreter &\u00a0Compiler",
    caption: "Compiled instructions and Fibonacci output",
    description: "An interpreter that executes a custom programming language and a compiler that translates it into stack-machine instructions, both implemented in OCaml.",
  },
  klondike: {
    title: "Klondike Solitaire",
    caption: "Basic and Whitehead game states",
    description: "A Java implementation of Basic and Whitehead Klondike Solitaire using reusable game models, a text-based interface, and JUnit testing.",
  },
};

export default function FeaturedProjectCard({ project, showDate = false }: { project: Project; showDate?: boolean }) {
  return (
    <ProjectCard project={project} {...previews[project.slug]} showDate={showDate}>
      <ProjectPreview project={project} />
    </ProjectCard>
  );
}
