import Link from "next/link";
import { contact } from "../../data/contact";
import styles from "./HomeHero.module.css";
import HeroGrid from "./HeroGrid";

type HomeHeroProps = {
  includeId?: boolean;
};

export default function HomeHero({
  includeId = true,
}: HomeHeroProps) {
  return (
    <section id={includeId ? "top" : undefined} className={styles.hero}>
      {includeId && <HeroGrid />}
      <div className={`page-shell ${styles.layout}`}>
        <h1>Justin Ho</h1>
        <p className={styles.intro}>Computer Engineering &amp; Computer Science</p>
        <p className={styles.university}>Northeastern University</p>
        <div className={styles.actions}>
          <Link href="/projects" className={styles.primary}>
            View projects
          </Link>
          <Link href="/resume" className={styles.secondary}>
            View resume
          </Link>
        </div>
        <div className={styles.links}>
          <a href={contact.github}>GitHub</a>
          <span aria-hidden="true">·</span>
          <a href={contact.linkedin}>LinkedIn</a>
          <span aria-hidden="true">·</span>
          <a href={contact.emailHref}>Email</a>
        </div>
      </div>
      {includeId && (
        <a className={styles.aboutLink} href="#about" aria-label="Scroll to About me">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="m5 9 7 7 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      )}
    </section>
  );
}
