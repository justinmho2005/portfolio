import EcgStudy from "../../components/EcgStudy";
import SanguineGallery from "../../components/SanguineGallery";
import HexapodStudy from "../../components/HexapodStudy";
import ProcessorStudy from "../../components/ProcessorStudy";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allProjects as projects } from "../../../data/projects";
import type { CourseworkSection } from "../../../data/coursework";
import styles from "./case-study.module.css";

type Props = { params: Promise<{ slug: string }> };
const records: Record<string, { date: string; context: string; platform: string; overview: string; facts: [string,string][]; flow: string[] }> = {
  "hexapod-robot": { date: "Fall 2024", context: "EECE 2160 · Partner project", platform: "DE10-Nano · Quartus", overview: "From a clock signal to independent servo control: adjustable PWM, stored position values, bounded updates, and joint selection.", facts: [["50 MHz", "Input clock"], ["20 ms", "PWM period"], ["3 joints", "One-leg control"], ["Lab reports", "Hardware observations"]], flow: ["Position input", "Bounded update", "PWM generator", "Servo joint"] },
  "riscv-processor": { date: "Summer 2025", context: "EECE 2322 / 2323 · Individual project", platform: "Xilinx Zynq · Vivado", overview: "A single-cycle datapath connects instruction decoding, register access, arithmetic, memory, and branching on an FPGA.", facts: [["Single cycle", "Processor design"], ["16-bit", "Labeled datapath"], ["SystemVerilog", "Hardware description"], ["Zynq FPGA", "Target platform"]], flow: ["Instruction fetch", "Decode & registers", "ALU & memory", "Write-back / branch"] },
  "ecg-signal-conditioning": { date: "Fall 2025", context: "EECE 2150 · Labs 14–15", platform: "AD627 · LT1490", overview: "Instrumentation amplification and active filtering condition the ECG for NI USB-6001 sampling. Separate MATLAB exercises explore filtering on synthetic signals.", facts: [["≈25", "Reported amplifier gain"], ["≈0.5 Hz", "High-pass design"], ["≈34 Hz", "Low-pass design"], ["≈82 dB", "Reported CMRR"]], flow: ["Differential signal", "AD627 amplifier", "High-pass / low-pass", "NI USB-6001 sampling"] },
  "analog-circuit-design": { date: "Spring 2026", context: "EECE 2412 / 2413 · Labs 1–5", platform: "Breadboarding · PSpice", overview: "Five electronics labs connect design calculations, circuit construction, simulation, and measurement across amplifiers and semiconductor devices.", facts: [["5 reports", "Electronics investigations"], ["≈20", "BJT target gain"], ["8–12 V", "Supply investigation"], ["PSpice", "Simulation comparison"]], flow: ["Calculate & design", "Simulate", "Build & measure", "Compare & refine"] },
};
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const {slug}=await params; const project=projects.find(item=>item.slug===slug); return { title:project ? `${project.title} | Justin Ho` : "Project not found | Justin Ho", description:project?.summary }; }

export default async function ProjectPage({ params }: Props) {
  const {slug}=await params;
  const project=projects.find(item=>item.slug===slug);
  if(!project) notFound();
  const record=records[slug];
  const index=projects.indexOf(project);
  const previous=projects[(index+projects.length-1)%projects.length];
  const next=projects[(index+1)%projects.length];
  const navigation = (
    <nav className={styles.navigation} aria-label="Project navigation"><div className="page-shell"><Link href={`/projects/${previous.slug}`}><span>← Previous project</span><strong>{previous.title}</strong></Link><Link href="/projects" className={styles.allProjects}>All projects</Link><Link href={`/projects/${next.slug}`}><span>Next project →</span><strong>{next.title}</strong></Link></div></nav>
  );

  if (!("image" in project)) {
    return (
      <main id="main-content" tabIndex={-1} className={styles.page}>
        <section className={styles.hero}>
          <div className={`page-shell ${styles.courseCopy}`}>
            <Link href="/projects" className={styles.back}>← All projects</Link>
            <p className={styles.label}>{project.category}</p>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
            <div className={styles.tags}>
              {project.tags.map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        </section>
        <div className={`page-shell ${styles.courseCopy}`}>
          {project.sections.map((section: CourseworkSection) => (
            <section key={section.title} className="case-study__section">
              <h2>{section.title}</h2>
              <p>{section.text}</p>
              {section.screenshots?.map(({ src, width, height, alt, caption, focusLeft }) => (
                <figure key={src} className={styles.courseFigure}>
                  <a href={src} target="_blank" rel="noreferrer">
                    <Image src={src} width={width} height={height} alt={alt} unoptimized
                      className={focusLeft ? styles.terminalOutput : undefined} />
                    Open full size ↗
                  </a>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </section>
          ))}
          {slug === "sanguine" && <SanguineGallery />}
        </div>
        {navigation}
      </main>
    );
  }

  const analog=slug==="analog-circuit-design";
  return <main id="main-content" tabIndex={-1} className={styles.page}>
    <section className={styles.hero}><div className={`page-shell ${styles.heroGrid}`}><div className={styles.heroCopy}><Link href="/projects" className={styles.back}>← All projects</Link><p className={styles.label}>{project.category}</p><h1>{project.title}</h1><p>{project.summary}</p><div className={styles.tags}>{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className={styles.actions}><a href="#project-overview" className="button button--primary">Explore the project ↓</a><Link href="/projects" className="button button--secondary">All projects →</Link></div></div><figure className={`${styles.heroImage} ${analog ? styles.plot : ""}`}><Image src={project.image} alt={project.alt} width={1536} height={1024} sizes="(max-width: 850px) 100vw, 55vw" preload /><figcaption>{analog ? "Original PSpice simulation · Lab 4" : "Illustrative project scene"}</figcaption></figure><aside className={styles.record}><div><span>Project record</span><strong>{record.date}</strong></div><div><span>Context</span><strong>{record.context}</strong></div><div><span>Platform & tools</span><strong>{record.platform}</strong></div></aside></div></section>
    <section id="project-overview" className={styles.overview}><div className={`page-shell ${styles.overviewGrid}`}><div><p className={styles.label}>01 / Overview</p><h2>Project at a glance.</h2><p>{record.overview}</p></div><div className={styles.facts}>{record.facts.map(([value,label])=><div key={label}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M7 7h10v10H7zM3 8h4m-4 4h4m-4 4h4m10-8h4m-4 4h4m-4 4h4M8 3v4m4-4v4m4-4v4M8 17v4m4-4v4m4-4v4" /></svg><strong>{value}</strong><span>{label}</span></div>)}</div></div></section>
    <section className={styles.system}><div className={`page-shell ${styles.systemGrid}`}><div><p className={styles.label}>02 / System approach</p><h2>{analog ? "From design to measurement." : "How the pieces connect."}</h2><p>{analog ? "A repeatable investigation process connects each design to its simulated and measured behavior." : "A simplified view of the functional path. Original artifacts and detailed evidence follow below."}</p></div><ol className={styles.flow}>{record.flow.map((step,i)=><li key={step}><span>0{i+1}</span><strong>{step}</strong></li>)}</ol></div></section>
    <div className={`page-shell ${styles.body}`}>
      {slug==="riscv-processor" ? <ProcessorStudy /> : slug==="hexapod-robot" ? <HexapodStudy /> : slug==="ecg-signal-conditioning" ? <EcgStudy /> : <div className={styles.analogBody}>
        <nav className="study-outline" aria-label="Case study sections"><a href="#analog-investigations">Investigations</a><a href="#analog-artifacts">Original artifacts</a><a href="#analog-reflection">Further details</a></nav>
        <section id="analog-investigations" className="case-study__section"><h2>Electronics from theory to measurement</h2><p>{project.sections[0].text}</p><div className={styles.investigations}>{project.sections.slice(1,5).map(section=><article key={section.title}><h3>{section.title}</h3><p>{section.text}</p></article>)}</div></section>
        <section className="case-study__section"><h2>A repeatable design and verification process</h2><ol className="study-steps"><li><h3>Measure the components and operating point</h3><p>The reports begin with bench measurements rather than ideal component values alone. Resistor values and transistor node voltages support calculations of current, bias conditions, and expected gain.</p></li><li><h3>Compare predicted and observed behavior</h3><p>Oscilloscope measurements test gain, phase, clipping, and frequency response. PSpice operating-point, transient, AC-sweep, and DC-sweep analyses provide separate model-based comparisons.</p></li><li><h3>Revise for practical constraints</h3><p>The amplifier work adds emitter feedback for stability and a bypass capacitor to recover AC gain. The night-light design adds a timing capacitor to prevent flickering. These changes address observed system behavior rather than only matching an ideal calculation.</p></li></ol><div className="study-table-wrap"><table className="study-table"><caption>Selected evidence across EECE 2413 Labs 1–5</caption><thead><tr><th scope="col">Investigation</th><th scope="col">Reported evidence</th></tr></thead><tbody>{[
["Op-amp gain and loading · Lab 1", "Measured gain magnitudes of 11.19 and 102.5 against targets of 10 and 101. Replacing the high-impedance piezoelectric load with an 8 Ω speaker produced no audible output."],
["LED voltage indicator · Lab 2", "Designed staged red/yellow/green activation for input bands of 0–2 V, 2–8 V, 8–17 V, and 17–24 V; the report concludes the design met its specifications."],
["Automatic night light · Lab 3", "Reported photocell resistance of 2.65 kΩ in light and 175 kΩ in darkness. A 100 µF timing capacitor delayed the response by roughly one second and prevented brief light interruptions from causing flicker."],
["Stable BJT amplifier · Lab 4", "The final design targeted gain near 20 and reportedly stayed within the required gain range across 8–12 V supplies."],
["MOSFET/CMOS comparison · Lab 5", "Measured transfer characteristics showed a sharper CMOS transition. The simplified PSpice MOSFET model differed from the physical device, including a simulated low-output level near 4 V."]
].map(([area,result])=><tr key={area}><th scope="row">{area}</th><td>{result}</td></tr>)}</tbody></table></div></section>
<section className="case-study__section"><h2>Applying transistor behavior</h2><div className="content-grid"><div className="content-panel"><h3>A light-sensitive switch</h3><p>The Lab 3 night light uses a CdS photocell in the transistor’s base-bias network. In darkness, its higher resistance allows the transistor to turn on and drive the LED. Illumination lowers the resistance and turns the LED off. The capacitor slows the base-voltage response so the light condition must persist before the output changes.</p></div><figure className="case-study__diagram"><a href="/projects/analog/night-light-schematic.png" target="_blank" rel="noreferrer"><Image src="/projects/analog/night-light-schematic.png" alt="Original automatic night-light schematic with 10 V supply, transistor, LED, photocell and 100 microfarad timing capacitor" width={456} height={445} sizes="(max-width: 800px) 90vw, 550px" /></a><figcaption>Original Lab 3 design schematic · <a href="/projects/analog/night-light-schematic.png" target="_blank" rel="noreferrer">Open full size ↗</a></figcaption></figure></div><h3>From inverter characteristics to logic</h3><p>Lab 5 used CD4007 MOSFETs to examine resistor-loaded NMOS and complementary CMOS inverter behavior. The design portion then implemented a three-input OR function using a three-input NOR followed by an inverter, with push-button inputs. This connects device-level characterization to digital logic construction.</p></section>

        <section id="analog-artifacts" className="case-study__section"><h2>Original design and simulation</h2><p>These figures come from the Lab 4 report. The frequency-response plot is a simulation result.</p><div className={styles.artifactPair}><figure className="case-study__diagram"><a href="/projects/analog/amplifier-schematic.png" target="_blank" rel="noreferrer"><Image src="/projects/analog/amplifier-schematic.png" alt="Original hand-drawn BJT amplifier schematic with bias network, split emitter resistor, and bypass capacitor" width={350} height={357} sizes="(max-width: 700px) 90vw, 400px" /></a><figcaption>Original amplifier schematic · <a href="/projects/analog/amplifier-schematic.png" target="_blank" rel="noreferrer">Open full size ↗</a></figcaption></figure><figure className="case-study__diagram"><a href={project.image} target="_blank" rel="noreferrer"><Image src={project.image} alt={project.alt} width={1536} height={1024} sizes="(max-width: 700px) 90vw, 600px" /></a><figcaption>PSpice AC sweep · <a href={project.image} target="_blank" rel="noreferrer">Open full size ↗</a></figcaption></figure></div></section>
        <section id="analog-reflection" className="case-study__section"><h2>Design tradeoffs and measurement</h2><p>{project.sections[5].text}</p><div className="content-grid"><div className="content-panel"><h3>Reading a bench measurement</h3><p>In one common-emitter measurement, a 21.3 mV input produced a 2.05 V output. Dividing the amplitudes gives a gain magnitude of about 96.2. This was a separate configuration from the later design targeting a gain of 20.</p></div><div className="content-panel"><h3>Gain versus stability</h3><p>Emitter resistance introduces negative feedback that stabilizes the BJT amplifier but reduces gain. Bypassing part of that resistance increases AC gain while preserving the DC bias network.</p></div><div className="content-panel"><h3>Models versus measurements</h3><p>Loading and component behavior affect practical performance. The Lab 1 speaker substitution exposed output-drive limitations, and Lab 5 showed why a simplified transistor model must be checked against the measured device.</p></div><div className="content-panel"><h3>Reading the AC sweep</h3><p>The PSpice sweep varies frequency to show where the simulated gain rolls off. The bench amplitude ratio gives gain at a single operating point. Comparing the two requires the same circuit configuration and frequency.</p></div></div><h3>Source material</h3><p>{project.sections[6].text}</p></section>
      </div>}
    </div>
    {navigation}
  </main>;
}

