import CroppedScreenshot from "../../components/CroppedScreenshot";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allProjects as projects } from "../../../data/projects";
import type { ProjectSection } from "../../../data/project-section";
import styles from "./case-study.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const {slug}=await params; const project=projects.find(item=>item.slug===slug); return { title:project ? `${project.title} | Justin Ho` : "Project not found | Justin Ho", description:project?.summary }; }

export default async function ProjectPage({ params }: Props) {
  const {slug}=await params;
  const project=projects.find(item=>item.slug===slug);
  if(!project) notFound();
  const index=projects.indexOf(project);
  const previous=projects[(index+projects.length-1)%projects.length];
  const next=projects[(index+1)%projects.length];
  const navigation = (
    <nav className={styles.navigation} aria-label="Project navigation"><div className="page-shell"><Link href={`/projects/${previous.slug}`}><span>← Previous project</span><strong>{previous.title}</strong></Link><Link href="/projects" className={styles.allProjects}>All projects</Link><Link href={`/projects/${next.slug}`}><span>Next project →</span><strong>{next.title}</strong></Link></div></nav>
  );

  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <section className={styles.hero}>
        <div className={`page-shell ${styles.courseCopy}`}>
          <Link href="/projects" className={styles.back}>← All projects</Link>
          <p className={styles.label}>{"context" in project ? project.context : project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <div className={styles.tags}>
            {project.tags.map(tag => <span key={tag}>{tag}</span>)}
          </div>
        </div>
      </section>
      <div className={`page-shell ${styles.courseCopy}`}>
        {project.sections.map((section: ProjectSection) => (
          <section key={section.title} className="case-study__section">
            <h2>{section.title}</h2>
            <p>{section.text}</p>
            {section.screenshots?.map(({ src, width, height, alt, caption, focusLeft, cropTaskbar }) => (
              <figure key={src} className={styles.courseFigure}>
                {cropTaskbar ? (
                  <CroppedScreenshot src={src} alt={alt} />
                ) : (
                  <a href={src} target="_blank" rel="noreferrer">
                    <Image src={src} width={width} height={height} alt={alt} unoptimized
                      className={focusLeft ? styles.terminalOutput : undefined} />
                    Open full size ↗
                  </a>
                )}
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </section>
        ))}
      </div>
      {navigation}
    </main>
  );
}
