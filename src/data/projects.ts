import { coursework, additionalCoursework, compilerProject, cs2800Projects } from "./coursework";
import { hexapodSections, riscvSections, ecgSections, analogSections } from "./hardware";

export const projects = [
  {
    slug: "hexapod-robot",
    title: "FPGA-Controlled Hexapod Robot",
    category: "Robotics / Embedded",
    image: "/project-hexapod-scene-v1.png",
    alt: "Illustrative laptop scene with a hexapod robot and servo control interface",
    summary: "FPGA-based PWM generation and push-button control for the Spider robot, progressing from a single servo to independent control of three joints on one leg.",
    tags: ["FPGA", "PWM", "Quartus", "Servo Control"],
    context: "EECE 2160 · Fall 2024 · Partner project",
    sections: hexapodSections,
  },
  {
    slug: "riscv-processor",
    title: "RISC-V-Style Single-Cycle Processor on FPGA",
    category: "FPGA / Digital Design",
    image: "/project-fpga-scene-v1.png",
    alt: "Illustrative laptop scene with processor design waveforms and an FPGA board",
    summary: "Designed and implemented a single-cycle processor on a Xilinx Zynq FPGA, integrating the datapath, control logic, register file, memory, instruction decoding, and branching.",
    tags: ["SystemVerilog", "RISC-V", "FPGA", "Vivado"],
    context: "EECE 2322 / 2323 · Summer 2025 · Individual project",
    sections: riscvSections,
  },
  {
    slug: "ecg-signal-conditioning",
    title: "ECG Signal Conditioning",
    category: "Analog / Signal Processing",
    image: "/project-ecg-scene-v1.png",
    alt: "Illustrative laptop scene with ECG signal analysis and an analog breadboard",
    summary: "Investigated ECG amplification and analog filtering with an AD627 instrumentation amplifier, LT1490 active filters, and NI USB-6001 acquisition.",
    tags: ["Analog Circuits", "ECG", "Active Filters", "DAQ"],
    context: "EECE 2150 · Fall 2025 · Labs 14–15",
    sections: ecgSections,
  },
  {
    slug: "analog-circuit-design",
    title: "Analog Circuit Design & Characterization",
    category: "Analog / Electronics",
    image: "/projects/analog/frequency-response.png",
    alt: "Original PSpice AC sweep from the BJT amplifier lab report",
    summary: "Built, measured, and simulated analog circuits across op amps, BJT amplifiers, diodes, and MOSFET/CMOS devices in EECE 2413.",
    tags: ["Analog Circuits", "PSpice", "Breadboarding", "Circuit Testing"],
    context: "EECE 2412 / 2413 · Spring 2026 · Labs 1–5",
    sections: analogSections,
  },
];

export type Project = (typeof projects)[number] | (typeof coursework)[number];
const entries: Project[] = [
  ...projects, compilerProject, ...cs2800Projects, ...coursework, ...additionalCoursework,
];

export const featuredProjects = [
  { slug: "sanguine", caption: "Sanguine · Red’s turn" },
  { slug: "mini-language-compiler", caption: "OCaml · Compiled loop and Fibonacci results" },
  { slug: "klondike", caption: "Klondike · Basic and Whitehead" },
].map(({ slug, caption }) => {
  const project = entries.find(entry => entry.slug === slug);
  if (!project) throw new Error("Missing featured project: " + slug);
  return { project, visual: { type: "preview" as const, caption } };
});

export const projectVisuals: Partial<Record<string, { type: "image"; src: string; alt: string; caption: string }>> = {
  "hexapod-robot": {
    type: "image",
    src: "/projects/hexapod/pwm-schematic.png",
    alt: "Original Quartus schematic for the hexapod servo PWM controller",
    caption: "PWM controller · Original Quartus schematic",
  },
  "riscv-processor": {
    type: "image",
    src: "/riscv-datapath.png",
    alt: "Original datapath diagram for the single-cycle processor",
    caption: "Processor datapath · Original project diagram",
  },
  "analog-circuit-design": {
    type: "image",
    src: "/projects/analog/frequency-response.png",
    alt: "PSpice frequency response of the BJT amplifier",
    caption: "Amplifier response · PSpice simulation",
  },
};

const featuredSlugs = new Set(featuredProjects.map(({ project }) => project.slug));
export const remainingProjects = entries
  .filter(project => !featuredSlugs.has(project.slug))
  .sort((a, b) => Number(Boolean(projectVisuals[b.slug])) - Number(Boolean(projectVisuals[a.slug])));

export const allProjects = [...featuredProjects.map(({ project }) => project), ...remainingProjects];
