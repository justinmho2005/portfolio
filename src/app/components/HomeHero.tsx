import Link from "next/link";
import { contact } from "../../data/contact";
import styles from "./HomeHero.module.css";

type HomeHeroProps = {
  includeId?: boolean;
};

export default function HomeHero({
  includeId = true,
}: HomeHeroProps) {
  return (
    <section id={includeId ? "top" : undefined} className={styles.hero}>
      <div className={`page-shell ${styles.layout}`}>
        <p className={styles.university}>Northeastern University</p>
        <h1>Justin Ho</h1>
        <p className={styles.intro}>
          I’m a computer engineering student working across hardware and software.
          My projects range from FPGA servo controllers to a compiler written in OCaml.
        </p>
        <div className={styles.actions}>
          <Link href="/projects" className={styles.primary}>
            View projects <span aria-hidden="true">→</span>
          </Link>
          <Link href="/resume" className={styles.secondary}>View resume</Link>
        </div>
        <div className={styles.links}>
          <a href={contact.github}>GitHub</a>
          <a href={contact.linkedin}>LinkedIn</a>
          <a href={contact.emailHref}>Email</a>
        </div>
      </div>
      {includeId && (
        <a href="#about" className={styles.scroll} aria-label="Scroll down to About">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4v16m-7-7 7 7 7-7" />
          </svg>
        </a>
      )}
    </section>
  );
}
