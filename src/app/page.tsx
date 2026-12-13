import { Fragment } from "react";
import { technicalSkills } from "../data/technicalSkills";
import Image from "next/image";
import Link from "next/link";
import FeaturedProjectCard from "./components/FeaturedProjectCard";
import { featuredProjects } from "../data/projects";
import { experience } from "../data/experience";
import { experiencePhotos } from "../data/experiencePhotos";
import HomeHeader from "./components/HomeHeader";
import HomeHero from "./components/HomeHero";
import styles from "./home.module.css";
import heroStyles from "./components/HomeHero.module.css";

const homeExperience: Record<string, string> = {
  "Fresenius Medical Care": "Developing an embedded audit logging system using C++ and JSON, with an emphasis on improving code maintainability, implementing mock-based unit tests, and strengthening test automation.",
  "Charles River Development": "Worked on containerizing a Java application's development environment using Docker and Docker Compose, focusing on maintaining API connectivity, validating integration behavior, and supporting future development.",
};

const skillOrder = [
  "Programming Languages", "Developer Tools", "Testing & Verification",
  "Web & Application Development", "Embedded Systems & Hardware", "Engineering Tools",
];
const homeSkills = [...technicalSkills].sort(
  (a, b) => skillOrder.indexOf(a.title) - skillOrder.indexOf(b.title)
);

const skillLabels: Record<string, string> = {
  "Developer Tools": "Development tools",
  "Unit Testing": "unit testing",
  "Integration Testing": "integration testing",
  Mocking: "mocking",
  Debugging: "debugging",
  Serialization: "serialization",
  "Memory-Mapped I/O": "memory-mapped I/O",
};

export default function Home() { return <><main id="main-content" tabIndex={-1} className="site-content"><HomeHeader/><HomeHero/>
  <section id="about" className={`${styles.light} ${styles.aboutSection}`}>
    <div className={`page-shell ${styles.about}`}>
      <div className={styles.aboutCopy}>
        <h2>About me</h2>
        <p>
          I&apos;m studying Computer Engineering and Computer Science at Northeastern University, with interests in software engineering, computer systems, and the intersection of hardware and software. I enjoy understanding how things work, solving problems, and building projects that put those ideas into practice.
        </p>
        <p>
          Outside of engineering, you&apos;ll usually find me on a golf course, following sports, or exploring a new hiking trail.
        </p>
      </div>
      <figure className={styles.aboutPhoto}>
        <Image
          src="/justin-headshot.png"
          alt="Justin Ho"
          fill
          sizes="(max-width: 750px) min(92vw, 360px), min(36vw, 360px)"
          className={styles.aboutPhotoImage}
        />
      </figure>
    </div>
  </section>
  <section id="projects" className={styles.projectSection}>
    <div className="page-shell">
      <div className={styles.projectsHeading}>
        <h2>Selected projects</h2>
      </div>
      <div className={styles.featuredProjects}>
        {featuredProjects.map(({ project }) => (
          <FeaturedProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <div className={`${heroStyles.actions} ${styles.projectsAction}`}>
        <Link href="/projects" className={heroStyles.secondary}>View all projects</Link>
      </div>
    </div>
  </section>
  <section id="experience" className={styles.experienceSection}>
    <div className="page-shell">
      <h2>Professional experience</h2>
      <div>
        {experience.map(job => (
          <article key={job.company} className={styles.experienceEntry}>
            <figure className={styles.experiencePhoto}>
              <a href={experiencePhotos[job.company].source ?? experiencePhotos[job.company].src} target="_blank" rel="noreferrer">
                <Image
                  src={experiencePhotos[job.company].src}
                  alt={experiencePhotos[job.company].alt}
                  fill
                  unoptimized={!!experiencePhotos[job.company].source}
                  sizes="(max-width: 750px) 100vw, (max-width: 1200px) 28vw, 320px"
                />
              </a>
              {experiencePhotos[job.company].source && (<figcaption><a href={experiencePhotos[job.company].source} target="_blank" rel="noreferrer">{experiencePhotos[job.company].credit}</a></figcaption>)}
            </figure>
            <div className={styles.experienceContent}>
              <div className={styles.experienceRole}>
                <h3>{job.company}</h3>
                <p>{job.role}</p>
              </div>
              <p className={styles.experienceMeta}>{job.period}<span>{job.location}</span></p>
              <div className={styles.experienceSummary}>
                <p>{homeExperience[job.company] ?? job.summary}</p>
                <p className={styles.experienceTechnologies}>{job.tags.slice(0, 4).map(tag => tag === "Unit Testing" ? "Unit testing" : tag).join(" · ")}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className={`${heroStyles.actions} ${styles.experienceAction}`}>
        <Link href="/experience" className={heroStyles.secondary}>View all experience</Link>
      </div>
    </div>
  </section>
  <section className={styles.skills}>
    <div className="page-shell">
      <h2>Technical skills</h2>
      <div className={styles.skillsGrid}>
        {homeSkills.map(({ title, items }) => (
          <div key={title}>
            <h3>{skillLabels[title] ?? title[0] + title.slice(1).toLowerCase()}</h3>
            <p>
              {items.map((item, index) => (
                <Fragment key={item}>
                  {index > 0 && ", "}<span>{skillLabels[item] ?? item}</span>
                </Fragment>
              ))}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
  <section id="education" className={styles.educationSection}>
    <div className="page-shell">
      <h2>Education</h2>
      <div className={styles.education}>
          <figure className={styles.city}>
            <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Ell_Hall_-_Northeastern_University_%2854953357542%29.jpg/960px-Ell_Hall_-_Northeastern_University_%2854953357542%29.jpg" alt="Ell Hall at Northeastern University’s Boston campus" width={960} height={540} unoptimized sizes="(max-width: 800px) 100vw, 500px"/>
            <figcaption>Photo by <a href="https://commons.wikimedia.org/wiki/File:Ell_Hall_-_Northeastern_University_(54953357542).jpg">Ajay Suresh / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></figcaption>
          </figure>
          <div className={styles.degree}>
            <h3>Northeastern University</h3>
            <p className={styles.degreeName}>B.S. in Computer Engineering &amp; Computer Science</p>
            <p className={styles.degreeFacts}>
              Combined major · Honors Program<br />
              Boston, MA · Expected graduation: Spring 2028
            </p>
            <p className={styles.degreeDescription}>
              My studies combine software development, computer architecture, digital systems, and embedded engineering, with practical experience gained through academic projects and Northeastern&apos;s co-op program.
            </p>
          </div>
      </div>
      <div className={`${heroStyles.actions} ${styles.educationAction}`}>
        <Link href="/education" className={heroStyles.secondary}>View education</Link>
      </div>
    </div>
  </section>
</main></>; }
