import { technicalSkills } from "../../data/technicalSkills";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeader from "../components/SectionHeader";
import { experience } from "../../data/experience";
import { projects, projectVisuals } from "../../data/projects";
import { experiencePhotos } from "../../data/experiencePhotos";
import { contact } from "../../data/contact";
import styles from "./resume.module.css";

export const metadata: Metadata = { title: "Resume | Justin Ho", description: "An overview of Justin Ho's Computer Engineering and Computer Science education, co-op experience, technical skills, and projects." };
function Icon({ kind }: { kind: string }) {
  const paths: Record<string, string> = { file: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6", chip: "M7 7h10v10H7zM3 8h4m-4 4h4m-4 4h4m10-8h4m-4 4h4m-4 4h4M8 3v4m4-4v4m4-4v4M8 17v4m4-4v4m4-4v4", code: "M8 5l-6 7 6 7m8-14 6 7-6 7M14 3l-4 18", tools: "M12 3v3m0 12v3M3 12h3m12 0h3M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0", system: "M3 4h18v13H3zM12 17v4M8 21h8M7 8l-2 2 2 2m10-4 2 2-2 2", signal: "M2 12h3l3-8 4 16 4-12 3 4h3" };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[kind] || paths.chip} /></svg>;
}
function Heading({ number, label, title, href, action }: { number: string; label: string; title: string; href?: string; action?: string }) { return <div className={styles.heading}><div><p className={styles.label}>{number} / {label}</p><h2>{title}</h2></div>{href && <Link href={href}>{action} →</Link>}</div>; }
export default function Page() {
  return <><SectionHeader active="Resume" /><main id="main-content" tabIndex={-1} className={styles.page}>
    <section className={styles.hero}><div className="page-shell"><p className={styles.label}>Resume</p><h1>A concise look<br />at my <span>background.</span></h1><p>My education, experience, technical skills, and selected projects in one place.</p></div></section>
    <section className={styles.section}><div className={`page-shell ${styles.about}`}><div><h2>About me</h2><p>I&apos;m Justin Ho, a Computer Engineering and Computer Science student at Northeastern University. I enjoy working across hardware and software, especially building physical systems and making them work with code.</p><p>I like the full engineering process: understanding a problem, building a solution, and testing it until it works as intended.</p><div className={styles.facts}><span>Combined major<strong>Computer Engineering & Computer Science</strong></span><span>Boston, MA<strong>Northeastern University · Honors Program</strong></span></div></div><aside className={styles.download}><div><Icon kind="file" /><div><h3>Resume PDF</h3><p>For a copy of my resume, email me directly.</p></div></div><Link className={styles.resumeRequest} href={contact.emailHref}>Request a copy by email ↗</Link><Link href="/contact">Contact & professional profiles →</Link></aside></div></section>
    <section className={styles.section}><div className="page-shell"><Heading number="01" label="Experience" title="Work experience." href="/experience" action="View full experience" /><div className={styles.jobs}>{experience.map(job => { const photo = experiencePhotos[job.company]; const year = job.period.match(/\d{4}/g)?.at(-1); return <article key={job.company} className={styles.job}><div className={styles.jobImage}><Image src={photo.src} alt={photo.alt} fill unoptimized={!!photo.source} sizes="(max-width: 500px) 100vw, (max-width: 1050px) 50vw, 240px" />{year && <span>{year}</span>}</div><div className={styles.jobCopy}><h3>{job.role}</h3><p className={styles.company}>{job.company}</p><p className={styles.meta}>{job.period}<br />{job.location}</p><p>{job.summary}</p><div className={styles.tags}>{job.tags.slice(0,4).map(tag => <span key={tag}>{tag}</span>)}</div>{photo.source && (<a className={styles.photoCredit} href={photo.source} target="_blank" rel="noreferrer">Photo: {photo.credit}</a>)}</div></article>; })}</div></div></section>
    <section className={styles.section}><div className="page-shell"><Heading number="02" label="Education" title="Northeastern University." href="/education" action="View full education" /><div className={styles.education}><figure><Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Ell_Hall_-_Northeastern_University_%2854953357542%29.jpg/960px-Ell_Hall_-_Northeastern_University_%2854953357542%29.jpg" alt="Ell Hall at Northeastern University in Boston" unoptimized width={960} height={540} sizes="(max-width: 800px) 100vw, 430px" /><figcaption><a href="https://commons.wikimedia.org/wiki/File:Ell_Hall_-_Northeastern_University_(54953357542).jpg" target="_blank" rel="noreferrer">Ajay Suresh / Wikimedia Commons · CC BY 4.0</a></figcaption></figure><div><h3>B.S. in Computer Engineering &amp; Computer Science</h3><p className={styles.company}>Northeastern University · Combined major, Honors Program</p><p className={styles.meta}>Expected graduation: Spring 2028 · Boston, Massachusetts</p><p>Connecting engineering fundamentals with implementation, simulation, and measurement through academic projects and co-op experience.</p><div className={styles.tags}>{["Computer Architecture", "Digital Systems", "Embedded Software", "Circuits & Signals"].map(tag => <span key={tag}>{tag}</span>)}</div></div></div></div></section>
    <section className={styles.section}>
      <div className="page-shell">
        <Heading number="03" label="Technical skills" title="Tools for building and testing." />
        <div className={styles.skills}>
          {technicalSkills.map(({ icon, title, items }) => (
            <article key={title}>
              <Icon kind={icon} />
              <h3>{title}</h3>
              <p>{items.join(" · ")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className={styles.section}><div className="page-shell"><Heading number="04" label="Featured projects" title="Selected projects." href="/projects" action="View all projects" /><div className={styles.projects}>{projects.filter(project => project.slug !== "analog-circuit-design").map(project => {
      const visual = projectVisuals[project.slug];
      return (
        <article key={project.slug} className={styles.project}>
          <div className={styles.projectImage}>
            {visual ? (
              <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 750px) 100vw, 33vw" />
            ) : (
              <span className="picture-placeholder">Picture coming soon.</span>
            )}
          </div>
          <div className={styles.projectCopy}>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div className={styles.tags}>{project.tags.slice(0,3).map(tag => <span key={tag}>{tag}</span>)}</div>
          </div>
        </article>
      );
    })}</div></div></section>
  </main></>;
}

