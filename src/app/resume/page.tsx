import ResumePreview from "../components/ResumePreview";
import type { Metadata } from "next";
import Link from "next/link";
import SectionHeader from "../components/SectionHeader";
import { contact } from "../../data/contact";
import { experience } from "../../data/experience";
import { storageProject } from "../../data/storage";
import { allProjects } from "../../data/projects";
import { technicalSkills } from "../../data/technicalSkills";
import hero from "../components/HomeHero.module.css";
import projects from "../projects/projects.module.css";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Resume | Justin Ho",
  description: "Justin Ho’s engineering co-ops, education, technical skills, and selected software and hardware projects.",
};

function ResumeAction() {
  return (
    <div className={`${hero.actions} ${styles.action}`}>
      <ResumePreview className={hero.primary} />
    </div>
  );
}

const jobs: Record<string, { bullets: string[]; tools: string[] }> = {
  "Fresenius Medical Care": {
    bullets: [
      "Refactored C++ code in an embedded audit logging system that recorded events in JSON, focusing on making the code easier to maintain.",
      "Developed unit tests that used mocks to isolate the logging code from its dependencies.",
      "Worked on automating verification so the team could repeat the same checks as the software changed.",
    ],
    tools: ["C++", "JSON", "Linux", "Unit testing", "Mocking", "Test automation"],
  },
  "Charles River Development": {
    bullets: [
      "Worked on moving an existing Java development environment into a dev container using Docker and Docker Compose.",
      "Investigated how to preserve the Java application’s API connection to another internal application from inside the container.",
      "Checked the setup manually and ran the existing integration tests to evaluate how the applications interacted.",
      "Helped define the next steps for the container project, which was still in development at the end of my co-op.",
    ],
    tools: ["Java", "Docker", "Docker Compose", "APIs", "Dev containers", "Integration testing"],
  },
};

const skills = [
  ["Programming Languages", "Programming languages"],
  ["Developer Tools", "Development tools"],
  ["Web & Application Development", "Web & application development"],
  ["Testing & Verification", "Testing & verification"],
  ["Embedded Systems & Hardware", "Embedded systems & hardware"],
  ["Engineering Tools", "Engineering tools"],
];

const selected = [
  {
    slug: storageProject.slug,
    title: storageProject.title,
    bullets: [
      "Researching how a distributed block storage service could handle concurrent reads and writes when a storage node fails.",
      "Planning automated recovery tests and benchmarks to measure how replication affects latency and throughput.",
    ],
  },
  {
    slug: "sanguine",
    title: "Sanguine Strategy Game",
    bullets: [
      "Collaborated on a two-player Java game with a shared board model and a separate Swing view and controller for each player.",
      "Worked on computer-player strategies that searched for legal moves and compared projected scores to decide whether a move could win a row.",
      "Used JUnit and mock views to test controller feedback, including attempts to confirm a move without selecting both a card and a cell.",
    ],
  },
  {
    slug: "mini-language-compiler",
    title: "Mini-Language Interpreter & Compiler",
    bullets: [
      "Built an OCaml interpreter and a compiler that translated expressions, assignments, conditionals, and loops into stack-machine instructions.",
      "Generated fresh jump labels for each conditional and loop so nested control structures had distinct branch destinations.",
      "Compared variable values from interpreted and compiled runs of conditionals, countdown loops, and Fibonacci programs.",
    ],
  },
  {
    slug: "klondike",
    title: "Klondike Solitaire",
    bullets: [
      "Built Basic and Whitehead variants around a shared abstract model, text controller, and view. A factory selected the rule set at startup.",
      "Separated variant-specific rules for dealing cards, building sequences, and filling empty piles from shared foundation logic.",
      "Wrote JUnit tests for model behavior, rendering, and command parsing, including quitting partway through a command.",
    ],
  },
  {
    slug: "riscv-processor",
    title: "RISC-V-Style FPGA Processor",
    bullets: [
      "Designed a single-cycle processor in SystemVerilog with a custom 16-bit datapath on a Xilinx Zynq FPGA.",
      "Connected instruction decoding, registers, the arithmetic logic unit, and data memory. Routed branch decisions back to the program counter.",
      "Tested arithmetic components with simulation vectors and inspected Vivado waveforms for overflow and branch behavior.",
    ],
  },
];

function Details({ bullets, tools }: { bullets: string[]; tools: string[] }) {
  return (
    <>
      <ul>{bullets.map(point => <li key={point}>{point}</li>)}</ul>
      <p className={styles.tools}>{tools.map(tool => <span key={tool}>{tool}</span>)}</p>
    </>
  );
}

export default function Page() {
  return (
    <>
      <SectionHeader active="Resume" />
      <main className={styles.page} id="main-content" tabIndex={-1}>
        <header className={`page-shell ${projects.intro} ${styles.intro}`}>
          <h1>Resume</h1>
          <ResumeAction />
          <p className={styles.printContact}>Justin Ho · {contact.email} · {contact.github}</p>
        </header>
        <div className={`page-shell ${styles.summary}`}>
          <p>Computer Engineering and Computer Science student at Northeastern University with professional experience in software development, embedded systems, and software verification. My experience includes Java and C++ development, containerized development environments, automated testing, and hardware-software integration.</p>
        </div>
        <section className={styles.linen}>
          <div className="page-shell">
            <h2>Professional experience</h2>
            {experience.map(job => (
              <article key={job.company}>
                <header className={styles.row}>
                  <div>
                    <h3>{job.company}</h3>
                    <p className={styles.role}>{job.role}</p>
                  </div>
                  <p className={styles.meta}>{job.period}<br />{job.location}</p>
                </header>
                <Details {...jobs[job.company]} />
              </article>
            ))}
          </div>
        </section>
        <section className="page-shell">
          <h2>Education</h2>
          <div className={styles.row}>
            <div>
              <h3>Northeastern University</h3>
              <p className={styles.role}>B.S. in Computer Engineering &amp; Computer Science</p>
              <p className={styles.facts}>Combined major · Honors Program<br />Cumulative GPA: 3.78 / 4.00</p>
            </div>
            <p className={styles.meta}>Boston, MA<br />Expected graduation: Spring 2028</p>
          </div>
          <div className={styles.course}>
            <div>
              <h3>Relevant coursework</h3>
              <ul>
                <li>Object-oriented design</li>
                <li>Fundamentals of computer science</li>
                <li>Logic and computation</li>
                <li>Computer architecture</li>
                <li>Embedded design</li>
                <li>Circuits and signals</li>
                <li>Electronics</li>
              </ul>
            </div>
            <div>
              <h3>Upcoming coursework</h3>
              <p className={styles.term}>Spring 2027</p>
              <ul>
                <li>Fundamentals of Software Engineering</li>
                <li>Algorithms and Data</li>
                <li>Computer Systems</li>
                <li>Introduction to Databases</li>
              </ul>
            </div>
          </div>
        </section>
        <section className={styles.linen}>
          <div className="page-shell">
            <h2>Technical skills</h2>
            <div className={styles.skills}>
              {skills.map(([key, title]) => (
                <div key={key}>
                  <h3>{title}</h3>
                  <p>{technicalSkills.find(group => group.title === key)?.items.join(", ")}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className={`page-shell ${styles.projects}`}>
          <h2>Selected projects</h2>
          <div className={styles.entries}>
            {selected.map(({ slug, title, bullets }) => {
              const project = allProjects.find(item => item.slug === slug)!;
              const context = "context" in project ? project.context : project.category;
              const semester = context?.match(/(?:Fall|Spring|Summer|Winter) \d{4}/)?.[0];
              return (
                <article key={slug}>
                  <header className={styles.row}>
                    <h3><Link href={`/projects/${slug}`}>{title}</Link></h3>
                    <p className={styles.meta}>{"status" in project ? [project.status, project.started].join(" · ") : semester}</p>
                  </header>
                  <Details bullets={bullets} tools={project.tags} />
                </article>
              );
            })}
          </div>
          <ResumeAction />
        </section>
      </main>
    </>
  );
}
