import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ProjectSection } from "../../../data/project-section";
import type { ContentsItem } from "./ArticleContents";
import styles from "./article.module.css";

type Screenshot = NonNullable<ProjectSection["screenshots"]>[number];
export type Neighbor = { slug: string; title: string };

export function ArticleSection({ item, children }: { item: ContentsItem; children: ReactNode }) {
  return (
    <section id={item.id} className={styles.section}>
      <h2>{item.title}</h2>
      {children}
    </section>
  );
}

export function ArticleFigure({ image, caption, lead = false }: {
  image: Screenshot;
  caption?: string;
  lead?: boolean;
}) {
  return (
    <figure className={styles.figure} style={{ maxWidth: Math.min(image.width, image.height > image.width ? 490 : 860) }}>
      <a href={image.src} target="_blank" rel="noreferrer" className={image.cropTaskbar ? styles.gameWindow : undefined}
        aria-label={`View full-size image in a new tab: ${image.alt}`}>
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
          unoptimized loading={lead ? "eager" : "lazy"} />
      </a>
      <figcaption>{caption ?? image.caption}</figcaption>
    </figure>
  );
}

export function ProjectNavigation({ previous, next }: { previous: Neighbor; next: Neighbor }) {
  return (
    <nav className={styles.navigation} aria-label="Project navigation">
      <Link href={`/projects/${previous.slug}`}>
        <span>← Previous project</span>{previous.title}
      </Link>
      <Link href="/projects">All projects</Link>
      <Link href={`/projects/${next.slug}`}>
        <span>Next project →</span>{next.title}
      </Link>
    </nav>
  );
}
