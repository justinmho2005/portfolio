import Image from "next/image";
import FeaturedProjectCard from "../components/FeaturedProjectCard";
import home from "../home.module.css";
import { library } from "./library";
import type { Metadata } from "next";
import ProjectCard from "../components/ProjectCard";
import { featuredProjects, projectVisuals, remainingProjects } from "../../data/projects";
import styles from "./projects.module.css";

export const metadata: Metadata = { title: "Projects | Justin Ho", description: "Explore Justin Ho’s robotics, FPGA processor, ECG signal conditioning, analog circuits, and coursework in OCaml and Java." };

// Keep the original gallery imagery available without rendering it in text-only rows.
const showRowImages = false;
const rowImages: typeof projectVisuals = {
  ...projectVisuals,
  "ecg-signal-conditioning": {
    type: "image",
    src: "/projects/ecg/synthetic-filtering.png",
    alt: "MATLAB plots of a synthetic square wave and its spectrum before and after filtering",
    caption: "Synthetic square wave before and after filtering",
  },
};

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <header className={`page-shell ${styles.intro}`}>
        <h1>Projects</h1>
        <p>A collection of software and hardware projects from my coursework and independent work.</p>
      </header>
      <section id="featured" className={`${home.projectSection} ${styles.featured}`}>
        <div className="page-shell">
          <div className={home.projectsHeading}><h2>Featured projects</h2></div>
          <div className={home.featuredProjects}>
            {featuredProjects.map(({ project }) => (
              <FeaturedProjectCard key={project.slug} project={project} showDate />
            ))}
          </div>
        </div>
      </section>
      <section id="more" className={`${home.projectSection} ${styles.more}`}>
        <div className="page-shell">
          <div className={home.projectsHeading}><h2>More projects</h2></div>
          <div className={styles.rows}>
            {remainingProjects.map(project => {
              const image = showRowImages ? rowImages[project.slug] : undefined;
              return (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  {...(library[project.slug] ?? { description: project.summary })}
                  showDate
                  caption={image?.caption}
                >
                  {image && (
                    <div className={styles.artifact}>
                      <Image src={image.src} alt={image.alt} fill sizes="(max-width: 750px) 95vw, 45vw" />
                    </div>
                  )}
                </ProjectCard>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
