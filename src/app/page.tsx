import Image from "next/image";
import Link from "next/link";
import FeaturedProjectCard, { type FeaturedProjectVisual } from "./components/FeaturedProjectCard";
import { projects } from "../data/projects";
import { experience } from "../data/experience";
import { experiencePhotos } from "../data/experiencePhotos";
import { contact } from "../data/contact";
import HomeHeader from "./components/HomeHeader";
import HomeHero from "./components/HomeHero";
import styles from "./home.module.css";

function Icon({kind}:{kind:string}) {
  const paths:Record<string,string>={chip:"M7 7h10v10H7zM3 8h4m-4 4h4m-4 4h4m10-8h4m-4 4h4m-4 4h4M8 3v4m4-4v4m4-4v4M8 17v4m4-4v4m4-4v4",idea:"M9 17h6m-5 4h4M8 14a6 6 0 1 1 8 0l-1 3H9z",people:"M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M3 21v-4a6 6 0 0 1 12 0v4M17 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 5v2",mountain:"M2 21l7-15 5 9 3-6 5 12H2zM6 12l3 2 2-3",code:"M8 5l-6 7 6 7m8-14 6 7-6 7M14 3l-4 18",tools:"M12 3v3m0 12v3M3 12h3m12 0h3M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",book:"M12 5C8 2 4 3 2 4v16c4-2 7-1 10 1m0-16c4-3 8-2 10-1v16c-4-2-7-1-10 1V5z",work:"M3 8h18v13H3zM8 8V4h8v4M3 13c6 4 12 4 18 0",email:"M2 5h20v14H2zM2 5l10 8L22 5",link:"M10 8l3-3a4 4 0 0 1 6 6l-3 3M14 16l-3 3a4 4 0 0 1-6-6l3-3M8 16l8-8"};
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[kind]||paths.chip}/></svg>;
}
const skills=[ ["code","Programming",["C/C++","Python","SystemVerilog","MATLAB","TypeScript"]], ["chip","Hardware & embedded",["FPGA","Digital Logic","PWM","Analog Circuits"]], ["tools","Tools & platforms",["Vivado","Quartus","Git","Linux","Docker","PSpice"]], ["idea","Testing & analysis",["Unit Testing","Mocks","Integration Testing","Signal Analysis"]] ] as const;
const featuredProjectVisuals: Record<string, FeaturedProjectVisual> = {
  "hexapod-robot": {
    type: "image",
    src: "/projects/hexapod/pwm-schematic.png",
    alt: "Original Quartus schematic for the hexapod servo PWM controller",
    caption: "PWM controller schematic · Quartus",
  },
  "riscv-processor": {
    type: "image",
    src: "/riscv-datapath.png",
    alt: "Original datapath diagram for the single-cycle processor",
    caption: "Processor datapath · original project diagram",
  },
  "ecg-signal-conditioning": {
    type: "placeholder",
    label: "Project image to add",
    description: "Circuit photo or measured ECG trace",
  },
};

export default function Home() { return <><main id="main-content" tabIndex={-1} className="site-content"><HomeHeader/><HomeHero/>
  <section id="about" className={`${styles.light} ${styles.aboutSection}`}>
    <div className={`page-shell ${styles.about}`}>
      <div className={styles.aboutCopy}>
        <p className={styles.label}>About me</p>
        <h2>A little about me.</h2>
        <p>
          I&apos;m studying computer engineering at Northeastern and enjoy working across hardware and software. I like taking an idea from an early design through testing and seeing it work in the real world.
        </p>
        <p>
          When I&apos;m away from class or projects, I&apos;m usually golfing, following sports, or looking for a trail to hike.
        </p>
        <Link href="/resume" className={styles.aboutLink}>More about my background <span aria-hidden="true">&rarr;</span></Link>
      </div>
      <figure className={styles.aboutPhoto}>
        <Image
          src="/justin-headshot.png"
          alt="Justin Ho"
          fill
          sizes="(max-width: 750px) 100vw, 40vw"
          className={styles.aboutPhotoImage}
        />
      </figure>
    </div>
  </section>
    <section id="projects" className={`${styles.projectSection} section section--dark`}>
    <div className="page-shell">
      <div className={styles.projectsHeading}>
        <h2>Selected projects.</h2>
        <Link href="/projects" className={styles.allProjectsLink}>All projects <span aria-hidden="true">&rarr;</span></Link>
      </div>
      <div className={styles.featuredProjects}>
        {projects.filter(project => project.slug !== "analog-circuit-design").map(project => (
          <FeaturedProjectCard
            key={project.slug}
            project={project}
            visual={featuredProjectVisuals[project.slug]}
          />
        ))}
      </div>
    </div>
  </section>
    <section id="experience" className={styles.light}>
    <div className="page-shell">
      <div className={styles.heading}>
        <div><p className={styles.label}>Experience</p><h2>Co-op roles.</h2></div>
        <Link href="/experience" className={styles.outlineButton}>Full experience <span aria-hidden="true">&rarr;</span></Link>
      </div>
      <div className={styles.experienceList}>
        {experience.map(job => (
          <article key={job.company} className={styles.experienceEntry}>
            <figure className={styles.experiencePhoto}>
              <a href={experiencePhotos[job.company].source} target="_blank" rel="noreferrer">
                <Image
                  src={experiencePhotos[job.company].src}
                  alt={experiencePhotos[job.company].alt}
                  fill
                  unoptimized
                  sizes="(max-width: 750px) 100vw, 240px"
                />
              </a>
              <figcaption><a href={experiencePhotos[job.company].source} target="_blank" rel="noreferrer">{experiencePhotos[job.company].credit}</a></figcaption>
            </figure>
            <div className={styles.experienceContent}>
              <div className={styles.experienceRole}>
                <h3>{job.company}</h3>
                <p>{job.role}</p>
              </div>
              <p className={styles.experienceMeta}>{job.period}<span>{job.location}</span></p>
              <div className={styles.experienceSummary}>
                <p>{job.summary}</p>
                <p className={styles.experienceTechnologies}>{job.tags.slice(0, 4).join(" · ")}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
  <section className={styles.skills}><div className="page-shell"><div className={styles.heading}><div><p className={styles.label}>Technical skills</p><h2>Tools for building and testing.</h2></div><p>Skills I’ve used across projects and co-op work.</p></div><div className={styles.skillsGrid}>{skills.map(([icon,title,tags])=><article key={title}><Icon kind={icon}/><div><h3>{title}</h3><div className={styles.tags}>{tags.map(tag=><span key={tag}>{tag}</span>)}</div></div></article>)}</div></div></section>
  <section id="education" className={styles.light}><div className={`page-shell ${styles.education}`}><div><p className={styles.label}>Education</p><h2>Northeastern University.</h2><figure className={styles.city}><Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Ell_Hall_-_Northeastern_University_%2854953357542%29.jpg/960px-Ell_Hall_-_Northeastern_University_%2854953357542%29.jpg" alt="Ell Hall at Northeastern University’s Boston campus" width={960} height={540} unoptimized sizes="(max-width: 800px) 100vw, 400px"/><figcaption>Photo by <a href="https://commons.wikimedia.org/wiki/File:Ell_Hall_-_Northeastern_University_(54953357542).jpg">Ajay Suresh / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></figcaption></figure></div><div className={styles.degree}><div className={styles.university}><Icon kind="book"/><span>Northeastern<br/>University</span></div><h3>B.S. in Computer Engineering &amp; Computer Science</h3><p className={styles.meta}>Combined major · Honors Program<br/>Boston, MA · Expected graduation: Spring 2028</p><p>Coursework in digital design, computer architecture, circuits, and embedded systems, reinforced by hands-on projects and co-op experience.</p><Link href="/education" className={styles.lightButton}>Explore my education →</Link></div><div className={styles.educationFeatures}>{[["book","Relevant coursework","Digital design, circuits and signals, embedded systems, and electronics."],["chip","Academic projects","RISC-V processor, FPGA servo control, and ECG circuits."],["work","Co-op program","Embedded software and containerized Java development."],["mountain","Boston perspective","Studying and building at Northeastern in Boston."]].map(([icon,title,copy])=><article key={title}><Icon kind={icon}/><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></section>
  <section id="contact" className={styles.contact}><div className={`page-shell ${styles.contactGrid}`}><div><p className={styles.label}>Let’s build something</p><h2>Get in touch.</h2><p>I’m always open to discussing engineering opportunities, projects, or interesting systems.</p><Link href="/contact" className={styles.contactLink}>Visit the contact page →</Link></div><div className={styles.contactCards}>{[["email","Email","Start a conversation.",contact.emailHref],["people","LinkedIn","Connect professionally.",contact.linkedin],["code","GitHub","Explore projects and code.",contact.github]].map(([icon,title,copy,href])=><a href={href} key={title} target={icon === "email" ? undefined : "_blank"} rel={icon === "email" ? undefined : "noreferrer"}><Icon kind={icon}/><h3>{title}</h3><p>{copy}</p><span>{icon === "email" ? "Email me →" : "View profile ↗"}</span></a>)}</div></div></section>
  <footer className="footer"><div className="page-shell footer__inner"><p>© 2026 Justin Ho</p><Link href="/resume">View resume →</Link></div></footer>
</main></>; }

