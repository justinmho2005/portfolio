import { coursework, additionalCoursework, compilerProject, cs2800Projects } from "./coursework";

export const projects = [
{ slug: "hexapod-robot", title: "FPGA-Controlled Hexapod Robot", category: "Robotics / Embedded", image: "/project-hexapod-scene-v1.png", alt: "Illustrative laptop scene with a hexapod robot and servo control interface", summary: "FPGA-based PWM generation and push-button control for the Spider robot, progressing from a single servo to independent control of three joints on one leg.", tags: ["FPGA", "PWM", "Quartus", "Servo Control"], sections: [
{ title: "Hardware and software together", text: "The documented FPGA work develops adjustable PWM generation and independent control of three servo-driven joints on one leg." },
{ title: "Technical focus", text: "Stored position values, bounded increments, and joint-selection inputs connect digital logic to controlled servo movement." }] },
{ slug: "riscv-processor", title: "RISC-V-Style Single-Cycle Processor on FPGA", category: "FPGA / Digital Design", image: "/project-fpga-scene-v1.png", alt: "Illustrative laptop scene with processor design waveforms and an FPGA board", summary: "Designed and implemented a single-cycle processor on a Xilinx Zynq FPGA, integrating the datapath, control logic, register file, memory, instruction decoding, and branching.", tags: ["SystemVerilog", "RISC-V", "FPGA", "Vivado"], sections: [
{ title: "Processor architecture", text: "The design integrates a datapath and control logic with a register file, memory, instruction decoding, and branching on a Xilinx Zynq FPGA." },
{ title: "Datapath", text: "The project diagram below shows the processor’s components and control connections. Open the full image to inspect the signal labels and connections." }] },
{ slug: "ecg-signal-conditioning", title: "ECG Signal Conditioning", category: "Analog / Signal Processing", image: "/project-ecg-scene-v1.png", alt: "Illustrative laptop scene with ECG signal analysis and an analog breadboard", summary: "Investigated ECG amplification and analog filtering with an AD627 instrumentation amplifier, LT1490 active filters, and NI USB-6001 acquisition.", tags: ["Analog Circuits", "ECG", "Active Filters", "DAQ"], sections: [
{ title: "Signal acquisition pipeline", text: "Instrumentation amplification and analog filtering prepare the ECG signal for acquisition. Separate MATLAB exercises used synthetic signals; completed MATLAB processing of the acquired ECG is not documented." },
{ title: "Technical focus", text: "The project connects circuit design with the acquisition and processing of ECG signals." }] }
,
{ slug: "analog-circuit-design", title: "Analog Circuit Design & Characterization", category: "Analog / Electronics", image: "/projects/analog/frequency-response.png", alt: "Original PSpice AC sweep from the BJT amplifier lab report", summary: "Built, measured, and simulated analog circuits across op amps, BJT amplifiers, diodes, and MOSFET/CMOS devices in EECE 2413.", tags: ["Analog Circuits", "PSpice", "Breadboarding", "Circuit Testing"], sections: [
{ title: "Electronics from theory to measurement", text: "Completed in EECE 2412, Fundamentals of Electronics, and EECE 2413, Lab for EECE 2412, at Northeastern University in Spring 2026. The lecture covers semiconductor devices, biasing, switching, CMOS logic, small-signal analysis, and PSpice modeling; the lab reinforces these topics through circuit construction and practical measurements. Five reports document hands-on circuit construction, measurements, calculations, and PSpice simulations across amplifiers and semiconductor devices." },
{ title: "BJT amplifier design", text: "Lab 4 investigated common-emitter amplifier gain, clipping, supply sensitivity, and frequency response. Emitter resistance improved stability while reducing gain; a bypass capacitor increased AC gain while retaining the DC bias network. The report documents a final amplifier targeting a gain of approximately 20, with measured gain remaining within the required range across supplies from 8 V to 12 V." },
{ title: "Op-amp microphone amplifier", text: "Lab 1 explored LM741 inverting and non-inverting circuits, including gain, phase shift, clipping, slew rate, and load effects. The report gives a measured gain magnitude of 11.19 against a theoretical value of 10 for the inverting circuit, and 102.5 against 101 for the non-inverting amplifier. PSpice simulations supported comparison with the experimental behavior." },
{ title: "MOSFET and CMOS characterization", text: "Lab 5 measured inverter voltage-transfer characteristics, extracted device parameters, and examined switching and amplification. The report describes a sharper transition and reduced power dissipation for the CMOS inverter compared with the resistor-loaded MOSFET circuit. It also documents differences between the simplified PSpice transistor model and the measured device." },
{ title: "Smaller circuit applications", text: "Lab 2 applied diode and Zener behavior to a staged LED voltage indicator. Lab 3 explored BJT operating regions and a photocell-based automatic night light, with a timing capacitor used to avoid flicker." },
{ title: "Engineering takeaways", text: "Across these labs, measurements and simulations reveal the practical effects of component behavior, loading, operating point, and frequency. The amplifier investigation highlights the tradeoff between gain and stability, while the MOSFET investigation demonstrates why simulation models must be compared with physical measurements." },
{ title: "Source material", text: "Based on Justin Ho’s final EECE 2413 Lab 1–5 reports from Spring 2026. The original schematic and AC sweep shown here come from Lab 4; the AC sweep is a simulation result, not a measured hardware trace." }
] }
];
export type Project = (typeof projects)[number] | (typeof coursework)[number];
export const allProjects: Project[] = [
  ...projects, compilerProject, ...cs2800Projects, ...coursework, ...additionalCoursework,
];

export const featuredProjects = [
  { slug: "sanguine", caption: "Sanguine · Red’s turn" },
  { slug: "mini-language-compiler", caption: "OCaml · Compiled loop and Fibonacci results" },
  { slug: "klondike", caption: "Klondike · Basic and Whitehead" },
].map(({ slug, caption }) => {
  const project = allProjects.find(entry => entry.slug === slug);
  if (!project) throw new Error("Missing featured project: " + slug);
  return { project, visual: { type: "preview" as const, caption } };
});
