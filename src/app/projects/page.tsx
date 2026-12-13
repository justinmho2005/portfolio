import type { Metadata } from "next";
import Link from "next/link";
import ProjectCard from "../components/ProjectCard";
import { featuredProjects, projectVisuals, remainingProjects } from "../../data/projects";
import styles from "./projects.module.css";

export const metadata: Metadata = { title: "Projects | Justin Ho", description: "Explore Justin Ho’s robotics, FPGA processor, ECG signal conditioning, analog circuits, and coursework in OCaml and Java." };

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <section className={styles.hero}>
        <div className="page-shell">
          <p className={styles.label}>Projects</p>
          <h1>Ideas into <span>working systems.</span></h1>
          <p>Exploring hardware, software, and the signals that connect them—through design, implementation, and testing.</p>
        </div>
      </section>
      <section className={styles.work}>
        <div className="page-shell">
          <h2>Featured Work</h2>
          <div className={styles.grid}>
            {featuredProjects.map(({ project, visual }, index) => (
              <ProjectCard key={project.slug} project={project} index={index} visual={visual} />
            ))}
          </div>
        </div>
      </section>
      <section className={styles.work}>
        <div className="page-shell">
          <h2>Projects</h2>
          <div className={styles.grid}>
            {remainingProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={featuredProjects.length + index}
                visual={projectVisuals[project.slug]}
              />
            ))}
          </div>
        </div>
      </section>
      <section className={styles.cta}><div className={`page-shell ${styles.ctaInner}`}><div><p className={styles.label}>Keep exploring</p><h2>Engineering beyond the project.</h2><p>See how academic work connects with my co-op experience.</p></div><div className={styles.actions}><Link className="button button--primary" href="/experience">View experience →</Link><Link className="button button--secondary" href="/contact">Get in touch →</Link></div></div></section>
    </main>
  );
}
