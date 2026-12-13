import type { Metadata } from "next";
import Link from "next/link";
import SectionHeader from "../components/SectionHeader";
import { contact } from "../../data/contact";
import hero from "../components/HomeHero.module.css";
import projects from "../projects/projects.module.css";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact | Justin Ho",
  description: "Contact Justin Ho about software engineering opportunities, projects, or professional experience.",
};

export default function Page() {
  return (
    <>
      <SectionHeader active="Contact" />
      <main id="main-content" tabIndex={-1} className={styles.page}>
        <header className={`page-shell ${projects.intro}`}>
          <h1>Contact</h1>
        </header>
        <div className={`page-shell ${styles.directory}`}>
          <section>
            <h2>Email</h2>
            <div className={hero.links}>
              <a href={contact.emailHref}>{contact.email}</a>
            </div>
          </section>
          <section>
            <h2>LinkedIn</h2>
            <div className={hero.links}>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/JustinMHo</a>
            </div>
          </section>
          <section>
            <h2>GitHub</h2>
            <div className={hero.links}>
              <a href={contact.github} target="_blank" rel="noreferrer">github.com/justinmho2005</a>
            </div>
          </section>
        </div>
        <section className={styles.resume}>
          <div className="page-shell">
            <h2>Resume</h2>
            <p>My professional experience, education, technical skills, and selected projects.</p>
            <div className={`${hero.actions} ${styles.resumeAction}`}>
              <Link className={hero.secondary} href="/resume">View resume</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
