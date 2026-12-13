import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeader from "../components/SectionHeader";
import projects from "../projects/projects.module.css";
import styles from "./education.module.css";

export const metadata: Metadata = { title: "Education | Justin Ho", description: "Justin Ho studies Computer Engineering and Computer Science at Northeastern University in Boston." };

const disciplines = [
  {
    name: "Computer science",
    courses: [
      {
        title: "Program Design and Implementation 2",
        term: "Fall 2025", code: "CS 3100",
        description: "Object-oriented design in Java, including abstraction, design patterns, model-view-controller architecture, and unit testing.",
        projects: [["sanguine", "Sanguine Strategy Game"], ["klondike", "Klondike Solitaire"], ["sparse-spreadsheet", "Sparse Spreadsheet"]],
      },
      {
        title: "Fundamentals of Computer Science 2",
        term: "Fall 2024", code: "CS 2510",
        description: "Recursive data structures, interfaces, and dynamic dispatch in Java, with event-driven programs that respond to user input.",
        projects: [["mastermind", "Mastermind"], ["bridgit", "BridgIt"], ["arithmetic-visitors", "Expression Tree Visitors"], ["concentration", "Concentration"]],
      },
      {
        title: "Logic and Computation",
        term: "Spring 2026", code: "CS 2800",
        description: "Propositional logic, satisfiability, and property-based testing, along with how interpreters and compilers evaluate and translate programs.",
        projects: [["mini-language-compiler", "Mini-Language Interpreter & Compiler"], ["cnf-satisfiability", "CNF Satisfiability Checker"]],
      },
      {
        title: "Fundamentals of Computer Science 1",
        term: "Spring 2024", code: "CS 2500 / 2501",
        description: "Representing data, designing functions through abstraction, and writing automated tests to check program behavior.",
        projects: [],
      },
    ],
  },
  {
    name: "Computer engineering",
    courses: [
      {
        title: "Fundamentals of Digital Design and Computer Organization",
        term: "Summer 2025", code: "EECE 2322 / 2323",
        description: "Digital logic and processor architecture, from decoding instructions to coordinating the datapath, registers, and memory on an FPGA.",
        projects: [["riscv-processor", "RISC-V-Style FPGA Processor"]],
      },
      {
        title: "Embedded Design: Enabling Robotics",
        term: "Fall 2024", code: "EECE 2160",
        description: "Digital design, Linux, and software control of physical devices, including pulse-width modulation for robot servos.",
        projects: [["hexapod-robot", "FPGA-Controlled Hexapod Robot"]],
      },
      {
        title: "Circuits and Signals: Biomedical Applications",
        term: "Fall 2025", code: "EECE 2150",
        description: "Differential amplification, active filtering, and analog-to-digital conversion for measuring biomedical signals.",
        projects: [["ecg-signal-conditioning", "ECG Signal Conditioning"]],
      },
      {
        title: "Fundamentals of Electronics",
        term: "Spring 2026", code: "EECE 2412 / 2413",
        description: "Diode circuits, transistor biasing, and CMOS logic. In the lab, I compared circuit simulations with measurements of amplifier gain and frequency response.",
        projects: [["analog-circuit-design", "Analog Circuit Design"]],
      },
    ],
  },
];

const upcomingCourses = [
  {
    title: "Fundamentals of Software Engineering",
    code: "CS 4530",
    description: "Software development methodologies, requirements analysis, design patterns, software architecture, testing, refactoring, and deployment, applied through a collaborative software engineering project.",
  },
  {
    title: "Computer Systems",
    code: "CS 3650",
    description: "Systems programming, operating system architecture, assembly language, virtual memory, processes, threads, synchronization, memory management, and file systems.",
  },
  {
    title: "Algorithms and Data",
    code: "CS 3000",
    description: "Algorithm design and analysis, computational complexity, correctness proofs, divide-and-conquer techniques, graph traversal, optimization, and efficient data representation.",
  },
  {
    title: "Introduction to Databases",
    code: "CS 3200",
    description: "Relational database design, entity-relationship modeling, normalization, SQL, indexing, query optimization, concurrency, and database application development.",
  },
];

export default function Page() {
  return (
    <>
      <SectionHeader active="Education" />
      <main id="main-content" tabIndex={-1} className={styles.page}>
        <header className={`page-shell ${projects.intro} ${styles.intro}`}>
          <h1>Education</h1>
        </header>
        <section className={`page-shell ${styles.overview}`}>
          <figure className={styles.campus}>
            <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Ell_Hall_-_Northeastern_University_%2854953357542%29.jpg/960px-Ell_Hall_-_Northeastern_University_%2854953357542%29.jpg" alt="Ell Hall at Northeastern University in Boston" unoptimized width={960} height={540} sizes="(max-width: 860px) 100vw, 42vw" />
            <figcaption><a href="https://commons.wikimedia.org/wiki/File:Ell_Hall_-_Northeastern_University_(54953357542).jpg" target="_blank" rel="noreferrer">Ell Hall photo by Ajay Suresh / Wikimedia Commons · CC BY 4.0</a></figcaption>
          </figure>
          <div>
            <h2>Northeastern University</h2>
            <p className={styles.degree}>B.S. in Computer Engineering &amp; Computer Science</p>
            <p className={styles.facts}>
              Combined major · Honors Program<br />
              Boston, MA<br />
              Expected graduation: Spring 2028<br />
              Cumulative GPA: 3.78 / 4.00
            </p>
            <p className={styles.copy}>My coursework spans software development, algorithms, computer architecture, digital design, electronics, and embedded systems.</p>
            <p className={styles.copy}>Through academic projects and Northeastern&apos;s co-op program, I&apos;ve applied these concepts in both classroom and professional engineering environments.</p>
          </div>
        </section>
        <section id="coursework" className={styles.directory}>
          <div className="page-shell">
            <h2>Relevant coursework</h2>
            <div className={styles.columns}>
              {disciplines.map(({ name, courses }) => (
                <section key={name}>
                  <h3>{name}</h3>
                  {courses.map(course => (
                    <article key={course.code}>
                      <h4>{course.title}</h4>
                      <p className={styles.term}>{course.term} · {course.code}</p>
                      <p>{course.description}</p>
                      {course.projects.length > 0 && (
                        <p className={styles.links}>
                          Related {course.projects.length === 1 ? "project" : "projects"}:{" "}
                          {course.projects.map(([slug, title], index) => (
                            <span key={slug}>
                              {index > 0 && "\u00a0\u00b7\u00a0"}
                              <Link href={`/projects/${slug}`}>{title}</Link>
                            </span>
                          ))}
                        </p>
                      )}
                    </article>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </section>
        <section className={styles.upcoming}>
          <div className="page-shell">
            <h2>Upcoming coursework</h2>
            <p className={styles.semester}>Spring 2027</p>
            <div className={styles.columns}>
              {upcomingCourses.map(course => (
                <div key={course.code}>
                  <h3>{course.title}</h3>
                  <p className={styles.term}>{course.code}</p>
                  <p>{course.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
