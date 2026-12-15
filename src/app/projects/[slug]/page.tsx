import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allProjects, type Project } from "../../../data/projects";
import { featuredPreviews } from "../../../data/featuredPreviews";
import type { ProjectSection } from "../../../data/project-section";
import { library } from "../library";
import titles from "../projects.module.css";
import { ArticleFigure, ArticleSection, ProjectNavigation } from "./Article";
import ArticleContents, { type ContentsItem } from "./ArticleContents";
import Sanguine from "./Sanguine";
import styles from "./article.module.css";

type Props = { params: Promise<{ slug: string }> };

function preview(project: Project) {
  const copy = featuredPreviews[project.slug] ?? library[project.slug];
  return {
    slug: project.slug,
    title: copy?.title ?? project.title,
    description: copy?.description ?? project.summary,
  };
}

export function generateStaticParams() {
  return allProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find(item => item.slug === slug);
  if (!project) notFound();
  const { title, description } = preview(project);
  return { title: `${title} | Justin Ho`, description: slug === "sanguine" ? project.summary : description };
}

function projectContext(project: Project) {
  if ("status" in project) return `${project.status} · ${project.context} · ${project.category}`;
  const context = "context" in project ? project.context : project.category;
  const semester = context.split(" · ")[1];
  const kind = project.slug === "hexapod-robot" || project.slug === "ecg-signal-conditioning"
    ? "Academic team project"
    : project.slug === "klondike" || project.slug === "riscv-processor"
      ? "Individual academic project"
      : "Academic project";
  return `${semester} · ${kind}`;
}

function groupSections(sections: ProjectSection[]) {
  const groups: (ContentsItem & { parts: ProjectSection[] })[] = [];
  for (const part of sections) {
    const current = groups.at(-1);
    if (current && part.subsection) {
      current.parts.push(part);
    } else {
      const id = part.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
      groups.push({ id, title: part.title, parts: [part] });
    }
  }
  return groups;
}

function ArticlePart({ part }: { part: ProjectSection }) {
  const { diagram, example } = part;
  return (
    <>
      {part.subsection && <h3>{part.title}</h3>}
      {part.text.split("\n\n").map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {part.milestones && (
        <ol className={styles.roadmap}>
          {part.milestones.map(({ name, status }) => (
            <li key={name}>{name} <small>— {status}</small></li>
          ))}
        </ol>
      )}
      {example && <pre className={styles.example}><code>{example}</code></pre>}
      {diagram && (
        <figure className={styles.diagram}>
          <div className={styles.flow}>
            <strong>{diagram.source}</strong>
            <div className={styles.players}>
              {diagram.paths.map(path => (
                <div key={path.label}>
                  <span aria-hidden="true">↓</span>
                  <strong>{path.label}</strong>
                  <small>{path.detail}</small>
                  <span aria-hidden="true">↓</span>
                </div>
              ))}
            </div>
            <strong>{diagram.result}</strong>
          </div>
          <figcaption>{diagram.caption}</figcaption>
        </figure>
      )}
      {part.screenshots?.map(image => !image.lead && <ArticleFigure key={image.src} image={image} />)}
    </>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = allProjects.findIndex(item => item.slug === slug);
  if (index < 0) notFound();
  const project = allProjects[index];
  const previous = allProjects[(index + allProjects.length - 1) % allProjects.length];
  const next = allProjects[(index + 1) % allProjects.length];
  if (slug === "sanguine") {
    return <Sanguine project={project} previous={previous} next={next} />;
  }

  const { title, description } = preview(project);
  const sections: ProjectSection[] = project.sections;
  const groups = groupSections(sections);
  const lead = sections.flatMap(section => section.screenshots ?? []).find(image => image.lead);
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <article>
        <header className={`${titles.intro} ${styles.intro}`}>
          <Link href="/projects">← All projects</Link>
          <h1>{title}</h1>
          <p className={styles.meta}>{projectContext(project)}</p>
          <p className={styles.description}>{description}</p>
          <p className={styles.meta}>{project.tags.join(" · ")}</p>
        </header>
        {lead && <ArticleFigure image={lead} lead />}
        <div className={`${styles.body} ${lead ? "" : styles.textOnly}`}>
          {groups.length >= 4 && <ArticleContents items={groups.map(({ id, title }) => ({ id, title }))} />}
          {groups.map(group => (
            <ArticleSection key={group.id} item={group}>
              {group.parts.map(part => <ArticlePart key={part.title} part={part} />)}
            </ArticleSection>
          ))}
        </div>
      </article>
      <ProjectNavigation previous={preview(previous)} next={preview(next)} />
    </main>
  );
}
