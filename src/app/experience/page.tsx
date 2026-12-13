import type { Metadata } from "next";
import Image from "next/image";
import SectionHeader from "../components/SectionHeader";
import { experience } from "../../data/experience";
import { experiencePhotos } from "../../data/experiencePhotos";
import projects from "../projects/projects.module.css";
import styles from "./experience.module.css";

export const metadata: Metadata = {
  title: "Experience | Justin Ho",
  description: "My professional experience through Northeastern University's co-op program, working in software development and embedded systems.",
};

const details: Record<string, {
  id: string;
  paragraphs: string[];
  technologies: string[];
}> = {
  "Fresenius Medical Care": {
    id: "fresenius",
    technologies: ["C++", "JSON", "Linux", "Unit testing", "Mocking", "Test automation"],
    paragraphs: [
      "At Fresenius, I worked on an embedded audit logging system written in C++ that used JSON to record events. Much of my work involved refactoring the code to make it easier to maintain.",
      "As I made changes, I wrote unit tests that used mocks to check the logging code in isolation. I also worked on automating those checks so we could repeat them as the software evolved.",
    ],
  },
  "Charles River Development": {
    id: "charles-river",
    technologies: ["Java", "Docker", "Docker Compose", "APIs", "Dev containers", "Integration testing"],
    paragraphs: [
      "During my co-op, I started working on moving a Java application's development environment into a dev container. I was new to Docker and Docker Compose, and I learned both while finding my way around a large Java codebase.",
      "The application needed to reach another internal application through an API from inside the container. To understand how the two worked together, I investigated the connection, checked the setup manually, and ran the existing integration tests.",
      "The project was still underway when my co-op ended, and I helped define the next steps for development.",
    ],
  },
};

export default function Page() {
  return (
    <>
      <SectionHeader active="Experience" />
      <main id="main-content" tabIndex={-1} className={styles.page}>
        <header className={`page-shell ${projects.intro} ${styles.intro}`}>
          <h1>Experience</h1>
        </header>
        {experience.map(job => {
          const role = details[job.company];
          const photo = experiencePhotos[job.company];
          const image = photo.portrait ?? photo;
          return (
            <article key={role.id} id={role.id} className={styles.employer}>
              <div className={`page-shell ${styles.overview}`}>
                <figure>
                  <div className={styles.photo}>
                    <Image src={image.src} alt={image.alt} fill unoptimized={!!photo.source}
                      sizes="(max-width: 860px) 100vw, (max-width: 1228px) 42vw, 496px" />
                  </div>
                  {photo.source && (
                    <figcaption>
                      <a href={photo.source} target="_blank" rel="noreferrer">{photo.credit}</a>
                    </figcaption>
                  )}
                </figure>
                <div className={styles.copy}>
                  <header>
                    <h2>{job.company}</h2>
                    <p className={styles.role}>{job.role}</p>
                    <p className={styles.meta}><span>{job.period}</span> <span>{job.location}</span></p>
                  </header>
                  <div className={styles.narrative} id={`${role.id}-focus`}>
                    {role.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <p className={styles.technologies}>
                    {role.technologies.map(technology => <span key={technology}>{technology}</span>)}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </main>
    </>
  );
}
