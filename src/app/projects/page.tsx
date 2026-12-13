import { coursework, additionalCoursework, cs2800Projects } from "../../data/coursework";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProjectCard, { type ProjectCardVisual } from "../components/ProjectCard";
import { featuredProjects, projects } from "../../data/projects";
import styles from "./projects.module.css";

export const metadata: Metadata = { title: "Projects | Justin Ho", description: "Explore Justin Ho’s robotics, FPGA processor, ECG signal conditioning, analog circuits, and coursework in OCaml and Java." };
const hardwareVisuals: Record<string, ProjectCardVisual> = {
  "hexapod-robot": {
    type: "image",
    src: "/projects/hexapod/pwm-schematic.png",
    alt: "Original Quartus schematic for the hexapod servo PWM controller",
    caption: "PWM controller · Original Quartus schematic",
  },
  "riscv-processor": {
    type: "image",
    src: "/riscv-datapath.png",
    alt: "Original datapath diagram for the single-cycle processor",
    caption: "Processor datapath · Original project diagram",
  },
  "ecg-signal-conditioning": {
    type: "placeholder",
    label: "Project image to add",
    description: "Circuit photo or measured ECG trace",
  },
};
function CourseLinks({ entries }: { entries: typeof coursework }) {
  return entries.map(project => (
    <Link key={project.slug} href={"/projects/" + project.slug} className={styles.courseLink}>
      <strong>{project.title}</strong>
      <span>{project.summary}</span>
      <span aria-hidden="true">→</span>
    </Link>
  ));
}

export default function ProjectsPage() {
  const hardware=projects.filter(project=>project.slug!=="analog-circuit-design");
  const analog=projects.find(project=>project.slug==="analog-circuit-design")!;
  return <main id="main-content" tabIndex={-1} className={styles.page}>
    <section className={styles.hero}><div className="page-shell"><p className={styles.label}>Projects</p><h1>Ideas into <span>working systems.</span></h1><p>Exploring hardware, software, and the signals that connect them—through design, implementation, and testing.</p><div className={styles.topics}><span>Robotics</span><span>Digital design</span><span>Analog electronics</span><span>Signal processing</span><span>Java</span><span>OCaml</span></div></div></section>
    <section className={styles.work}>
      <div className="page-shell">
        <div className={styles.heading}>
          <div><p className={styles.label}>01 / Featured projects</p><h2>Highlighted work.</h2></div>
          <p>Software design in Java and OCaml, from card game rules to virtual machines.</p>
        </div>
        <div className={styles.grid}>
          {featuredProjects.map(({ project, visual }, index) => (
            <ProjectCard key={project.slug} project={project} index={index} visual={visual} />
          ))}
        </div>
      </div>
    </section>
    <section className={styles.work}>
      <div className="page-shell">
        <div className={styles.heading}>
          <div><p className={styles.label}>02 / Hardware and embedded systems</p><h2>Robotics, processors and signals.</h2></div>
        </div>
        <div className={styles.grid}>
          {hardware.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={featuredProjects.length + index} visual={hardwareVisuals[project.slug]} />
          ))}
        </div>
      </div>
    </section>
    <section className={styles.explorations}><div className="page-shell"><div className={styles.heading}><div><p className={styles.label}>03 / Further explorations</p><h2>From theory to measurement.</h2></div><p>Hands-on investigations in circuit behavior and electronics.</p></div><article className={styles.analog}><Link href={`/projects/${analog.slug}`} className={styles.plot} aria-label={`View ${analog.title}`}><Image src={analog.image} alt={analog.alt} fill sizes="(max-width: 700px) 90vw, 430px"/><span>Original simulation · EECE 2413</span></Link><div className={styles.analogCopy}><p className={styles.label}>07 / Analog & electronics</p><h3>{analog.title}</h3><p>{analog.summary}</p><div className={styles.tags}>{analog.tags.map(tag=><span key={tag}>{tag}</span>)}</div><Link href={`/projects/${analog.slug}`}>Explore the case study <span aria-hidden="true">→</span></Link></div></article></div></section>
    <section className={styles.work}>
      <div className="page-shell">
        <div className={styles.heading}>
          <div><p className={styles.label}>04 / CS 2800 · Spring 2026</p><h2>Programming languages and logic.</h2></div>
        </div>
        <CourseLinks entries={cs2800Projects} />
      </div>
    </section>
    <section className={styles.work}>
      <div className="page-shell">
        <div className={styles.heading}>
          <div><p className={styles.label}>05 / Computer science</p><h2>Games and algorithms.</h2></div>
          <p>Java coursework exploring game rules, user interaction and recursive data structures.</p>
        </div>
        <div className={styles.grid}>
          {coursework.filter(entry => !featuredProjects.some(({ project }) => project === entry)).map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={featuredProjects.length + projects.length + index} />
          ))}
        </div>
      </div>
    </section>
    <section className={styles.explorations}>
      <div className="page-shell">
        <div className={styles.heading}>
          <div><p className={styles.label}>{additionalCoursework[0].category}</p><h2>Additional coursework projects</h2></div>
        </div>
        <CourseLinks entries={additionalCoursework} />
      </div>
    </section>
    <section className={styles.cta}><div className={`page-shell ${styles.ctaInner}`}><div><p className={styles.label}>Keep exploring</p><h2>Engineering beyond the project.</h2><p>See how academic work connects with my co-op experience.</p></div><div className={styles.actions}><Link className="button button--primary" href="/experience">View experience →</Link><Link className="button button--secondary" href="/contact">Get in touch →</Link></div></div></section>
  </main>;
}

