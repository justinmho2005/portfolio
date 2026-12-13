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
            <h2>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                <rect x="2" y="4.5" width="20" height="15" rx="2" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              Email
            </h2>
            <div className={hero.links}>
              <a href={contact.emailHref}>{contact.email}</a>
            </div>
          </section>
          <section>
            <h2>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M3.5 1.5h17a2 2 0 0 1 2 2v17a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2v-17a2 2 0 0 1 2-2ZM6.2 4.3a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM4.65 9.35v10.1h3.1V9.35Zm5.1 0v10.1h3.1v-5c0-1.4.3-2.7 2-2.7s1.7 1.6 1.7 2.8v4.9h3.1v-5.6c0-2.8-.6-4.8-3.8-4.8a3.3 3.3 0 0 0-3.1 1.7v-1.4Z" />
              </svg>
              LinkedIn
            </h2>
            <div className={hero.links}>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/JustinMHo</a>
            </div>
          </section>
          <section>
            <h2>
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38l-.01-1.49c-2.23.49-2.7-1.07-2.7-1.07-.36-.93-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.83 1.22.83.71 1.22 1.87.87 2.33.67.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.96 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82A7.65 7.65 0 0 1 8 3.74c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.08-1.87 3.75-3.65 3.95.29.25.54.74.54 1.49v2.31c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
              </svg>
              GitHub
            </h2>
            <div className={hero.links}>
              <a href={contact.github} target="_blank" rel="noreferrer">github.com/justinmho2005</a>
            </div>
          </section>
        </div>
        <section className={styles.resume}>
          <div className={`page-shell ${styles.resumeInner}`}>
            <div>
              <h2>Resume</h2>
              <p>My professional experience, education, technical skills, and selected projects.</p>
            </div>
            <div className={`${hero.actions} ${styles.resumeAction}`}>
              <Link className={hero.secondary} href="/resume">View resume</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
