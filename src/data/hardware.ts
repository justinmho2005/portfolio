import type { ProjectSection } from "./project-section";

export const hexapodSections: ProjectSection[] = [
  {
    title: "Controlling one leg",
    text: "Preeth Somanchi and I used Intel Quartus Prime Lite and the DE10-Nano SoC to control servo motors on the Spider robot. We started with one adjustable pulse generator, then added the ability to step three joints on a single leg independently or together.\n\nThe design separates two timing problems. A servo needs a steady train of pulses, but its target position should change only when the operator commits a new command.",
  },
  {
    title: "Pulse-width modulation",
    text: "At 50 MHz, a counter running for 1,000,000 clock cycles gives a 20 ms period. A 32-bit register holds the pulse width. The comparator in the Quartus schematic above keeps the output high until the count reaches that value.\n\nWidths of 30,000, 75,000, and 120,000 counts correspond to 0.6 ms, 1.5 ms, and 2.4 ms. The period stays constant as the high time changes.",
    screenshots: [{
      lead: true,
      src: "/projects/hexapod/pwm-schematic.png",
      width: 982, height: 461,
      alt: "A period counter, duty-cycle register, and comparator generate the servo-control signal.",
      caption: "Lab 4 · The output stays high while the counter is below the stored pulse width.",
    }],
  },
  {
    title: "Loading a target position",
    subsection: true,
    text: "A four-switch input is scaled by 3,000 and offset by 30,000. The load button commits the new value to the PWM register, so changing switches alone does not immediately move the servo. The switch mapping spans 30,000–75,000 counts, or 0.6–1.5 ms high pulses. This covers the lower half of the report’s nominal 0.6–2.4 ms servo range.",
    screenshots: [{
      src: "/projects/hexapod/servo-control.png",
      width: 1015, height: 283,
      alt: "The switch input is multiplied by 3,000 and offset by 30,000 before entering the PWM module.",
      caption: "Lab 4 · Switch inputs set the target and the load button updates the register.",
    }],
  },
  {
    title: "Incremental position control",
    text: "For incremental moves, the circuit detects a press and release on an active-low button using D flip-flops. Releasing the button triggers one update pulse. Holding it down does not keep advancing the position. The circuit documentation does not establish separate mechanical debouncing.\n\nAt 50 MHz each clock cycle takes 20 ns. Multiplying by the 3,000-count step gives 60 µs per update.",
  },
  {
    title: "Keeping commands within bounds",
    subsection: true,
    text: "A 32-bit add/subtract block proposes the next width. Comparators determine whether the candidate lies inside the configured limits, and a multiplexer selects the candidate, the unchanged current value, or the 75,000-count reset position. The bounds therefore constrain the stored command rather than relying on the operator to stop at the right point.",
  },
  {
    title: "Simulation at the limits",
    subsection: true,
    text: "In simulation, a reset input of zero selected 75,000 counts. At 98,000 counts, a decrement produced 95,000. An increment would have exceeded the configured limit at 101,000, so the register held 98,000. At 65,535, both updates were valid and produced 68,535 and 62,535.",
    screenshots: [{
      src: "/projects/hexapod/dc-update-waveform.png",
      width: 1565, height: 94,
      alt: "Archived Quartus waveform showing current duty cycle, direction, and the next duty-cycle value.",
      caption: "Lab 5 · Simulated current and next pulse widths for the selected direction.",
    }],
  },
  {
    title: "Three-channel hardware verification",
    text: "The SpiderOneLeg design shares the clock, update button, reset button, and direction switch across three channels. Each has its own enable switch. Reset overrides the enables, allowing all three joints to return to a known position together.\n\nOn the robot, all enabled joints incremented. With the second channel disabled, only the first and third joints decremented. Reset returned all three to the expected position. These checks covered joint control on one leg.",
  },
  {
    title: "Memory-mapped control",
    subsection: true,
    text: "In a separate DE1-SoC exercise, our C++ program used mmap to access the lightweight bridge. Register reads captured switch and button states, and writes changed the LEDs. A similar interface could supply a servo target while the FPGA maintained the pulse timing. The software exercise drove LEDs only.",
  },
];

export const riscvSections: ProjectSection[] = [
  {
    title: "Processor architecture",
    text: "I built the processor around a custom 16-bit datapath. Its design follows the RISC-V approach to register operations, memory access, and branching, with a custom instruction format. The project makes no claim of compatibility with the standard RISC-V instruction set.\n\nThe central design problem was routing different instructions through the same hardware. An arithmetic instruction needs the ALU result, a load needs memory data, and a branch needs a decision about the next program counter value.",
  },
  {
    title: "Fetch and instruction decoding",
    subsection: true,
    text: "The program counter selects an instruction from instruction memory. A mapper separates its fields for the decoder. The decoder coordinates the datapath with RegWrite, RegDst, ALUSrc1, ALUSrc2, ALUOp, MemWrite, MemToReg, and Regsrc.\n\nA debounced push button supplies a clock signal for stepping through the hardware. Vivado Virtual I/O (VIO) exposes internal signals for control and observation.",
    screenshots: [{
      lead: true,
      src: "/riscv-datapath.png",
      width: 822, height: 605,
      alt: "Original processor datapath with PC logic, instruction memory, mapper, decoder, register file, ALU, data memory, multiplexers, debounce, and VIO",
      caption: "Original processor datapath · The branch signal returns from the ALU to the program counter.",
    }],
  },
  {
    title: "Arithmetic and overflow",
    text: "The two-input SystemVerilog adder retains a 16-bit sum and reports signed overflow separately. Overflow occurs when two operands of the same sign produce a result with the opposite sign. The testbench used supplied vectors along with all-zero and all-one patterns before the board checks.",
  },
  {
    title: "Checking the adder on the PYNQ-Z2",
    subsection: true,
    text: "On the PYNQ-Z2, Vivado Virtual I/O (VIO) supplied 0x0025 and 0x0045. The display showed 0x006A and the report recorded no overflow. A second reported vector, 0xA415 + 0xA555, produces 0x496A with overflow set to 1. Together, these cases illustrate checking both the numeric output and the signed-overflow flag.",
    screenshots: [{
      src: "/projects/processor/adder-hardware.jpg",
      width: 1536, height: 2048,
      alt: "Original PYNQ-Z2 hardware test showing VIO inputs 0025 and 0045 and the board display result 006A",
      caption: "Lab 1 · Hardware check of the 16-bit adder on the Zynq-7020 board.",
    }],
  },
  {
    title: "ALU operations and branches",
    subsection: true,
    text: "The ALU takes two signed 16-bit operands and a 4-bit operation selector. It supports addition, inversion, AND, OR, XOR, arithmetic right shift, left shift, and zero and nonzero branch tests. Unassigned codes clear the result and flags.\n\nAddition sets the overflow flag when needed. A separate take_branch output sends the branch decision back to the program counter, keeping it independent of the arithmetic result.",
    screenshots: [{
      src: "/projects/processor/alu-waveform.png",
      width: 1633, height: 949,
      alt: "Original Lab 2 Vivado waveform showing ALU operands, operation selector, result, overflow, and branch output",
      caption: "Lab 2 · Vivado simulation of the ALU result, overflow flag and branch decision.",
    }],
  },
  {
    title: "Registers and operand selection",
    text: "The register file holds eight 16-bit values. Reads are combinational, writes occur on a clock edge with write-enable asserted, and reset clears the registers. Two multiplexers select register values, zero, or an immediate operand.\n\nThe integration test wrote 12 and 17 to registers 2 and 3, then read them back through the ALU. The resulting sum of 29 checked the path from register writes through operand selection to arithmetic.",
  },
  {
    title: "Data memory and write-back",
    subsection: true,
    text: "I connected a Vivado memory IP core to the supplied top-level module. For a store, the ALU supplies the memory address and a register supplies the data. For a load, the write-back multiplexer routes the memory output to the register file. Arithmetic instructions use the same write port but select the ALU result directly.",
  },
  {
    title: "Exercising loads and stores",
    subsection: true,
    text: "The extended VIO configuration exposed register writes, operand selection, memory addresses, memory writes, and write-back selection. Hardware sequences exercised stores from registers to memory and loads back into registers.",
  },
  {
    title: "Verification and scope",
    text: "The adder and ALU checks combined SystemVerilog testbenches, Vivado waveforms, and PYNQ board tests. The register file and ALU ran together in simulation. The memory checks ran directly on hardware without a separate simulation run.\n\nThe reports recorded matching adder and ALU outputs and correct memory transfers. I also wrote and ran assembly programs to exercise instructions and branching. The numerical results here come from the individual component and integration checks.",
  },
];

export const ecgSections: ProjectSection[] = [
  {
    title: "Differential amplification",
    text: "Our team needed to amplify a small voltage difference while rejecting signals common to both inputs. We characterized the AD627 with a known input before connecting electrodes. Two 1.5 V batteries provided ±1.5 V rails, the REF pin was grounded, and bypass capacitors reduced supply noise and transients.\n\nWith a 10 Hz sine wave on one input and the other grounded, approximately 30 mV peak-to-peak at the input produced 750 mV peak-to-peak at the output. That gives a differential gain near 25.",
  },
  {
    title: "Measuring bandwidth and rejection",
    subsection: true,
    text: "The input frequency was increased until the gain fell to approximately 0.707 of its maximum. A separate test drove both inputs with the same signal to estimate common-mode gain. The report gives approximately 8 kHz bandwidth and 82 dB common-mode rejection. The measured common-mode gain was approximately 0.002. Comparing it with the differential gain of about 25 gives the reported rejection ratio.",
  },
  {
    title: "Active filtering before conversion",
    text: "Electrode contact potentials can introduce a DC offset large enough to consume the amplifier’s available range. The 0.5 Hz high-pass stage used unity gain to reduce the risk of saturation. The LT1490 suited the low supply voltage and offered low input bias current.\n\nA low-pass stage added gain near 2 and attenuated higher frequencies. Together, the two stages targeted a passband of approximately 0.5–34 Hz ahead of the converter.",
  },
  {
    title: "Signal quality and headroom",
    subsection: true,
    text: "Once clipping or aliasing occurs, digital processing cannot reliably recover the original waveform. The team observed less baseline drift and high-frequency noise while retaining the ECG waveform. The report does not quantify that improvement.",
  },
  {
    title: "Data acquisition",
    text: "The acquisition notes describe sampling the conditioned signal with an NI USB-6001 and importing it into MATLAB. The report’s conclusion says the team did not process the signals in MATLAB. The digital filtering results shown here come from a separate synthetic input.",
  },
  {
    title: "Sampling a known signal",
    subsection: true,
    text: "In a separate exercise, the team configured a National Instruments USB-DAQ in MATLAB and sampled a 500 Hz sine wave at 10,000 samples per second for 0.01 seconds. Audio tests compared 20 kHz, 5 kHz, and 1 kHz sampling. The lower-rate recordings sounded increasingly different from the source. These settings apply to the test signals only.",
  },
  {
    title: "Filter simulation and MATLAB experiments",
    text: "In an independent check of an LT1490 low-pass circuit, LTspice AC sweeps gave cutoffs of 158.5 Hz and 159.1 Hz at two input amplitudes. With a square-wave input, the low-pass configuration rounded the transitions and the high-pass configuration emphasized the edges. These simulations used a different circuit configuration from the ECG passband.",
  },
  {
    title: "Filtering a synthetic square wave",
    subsection: true,
    text: "The MATLAB exercise transformed a synthetic signal with an FFT, multiplied its spectrum by a filter transfer function, and transformed it back into the time domain. Tests included a 10 Hz low-pass cutoff, a 50 Hz high-pass cutoff, and a band-pass filter centered at 10 Hz with Q = 100. The band-pass result at the top of the page isolates the square wave’s fundamental frequency.",
    screenshots: [{
      lead: true,
      src: "/projects/ecg/synthetic-filtering.png",
      width: 1245, height: 492,
      alt: "Original Lab 13 MATLAB plots comparing a synthetic square wave, its original and filtered spectra, and the filtered time-domain output",
      caption: "MATLAB filtering exercise using a synthetic square wave and its spectrum. This is not a recorded ECG.",
    }],
  },
];

export const analogSections: ProjectSection[] = [
  {
    title: "Comparing predictions with measurements",
    text: "A gain measurement depends on the load, supply voltage, bias point, and signal frequency. Across these circuits, measured resistor values and transistor node voltages provided the inputs for calculations of current, bias, and expected gain.\n\nOscilloscope measurements captured phase, clipping, gain, and frequency response. PSpice operating-point, transient, AC-sweep, and DC-sweep analyses provided a second set of predictions to compare against the bench.",
  },
  {
    title: "Op-amp gain and loading",
    text: "The LM741 experiments covered inverting and non-inverting gain, phase shift, clipping, slew rate, and load effects. The measured inverting gain magnitude was 11.19 against a theoretical 10. The non-inverting circuit measured 102.5 against 101.\n\nThe load changed the practical result. Replacing the high-impedance piezoelectric load with an 8 Ω speaker produced no audible output.",
  },
  {
    title: "Diodes and switching circuits",
    text: "A voltage indicator used diodes and Zener diodes to light LEDs in four bands: 0–2 V, 2–8 V, 8–17 V, and 17–24 V. The report records that the indicator met those thresholds.",
  },
  {
    title: "A light-sensitive switch",
    subsection: true,
    text: "The night light uses a CdS photocell in the transistor’s base-bias network. In darkness, its higher resistance allows the transistor to turn on and drive the LED. Illumination lowers the resistance and turns the LED off. The capacitor slows the base-voltage response so the light condition must persist before the output changes. The measured photocell resistance rose from 2.65 kΩ in light to 175 kΩ in darkness. A 100 µF capacitor delayed the response by roughly one second.",
    screenshots: [{
      src: "/projects/analog/night-light-schematic.png",
      width: 456, height: 445,
      alt: "Original automatic night-light schematic with 10 V supply, transistor, LED, photocell and 100 microfarad timing capacitor",
      caption: "Lab 3 · The photocell and capacitor control the transistor that drives the LED.",
    }],
  },
  {
    title: "Common-emitter amplifier design",
    text: "Increasing emitter resistance improved stability at the expense of gain. A bypass capacitor increased AC gain while preserving the DC bias network. The final amplifier targeted a gain of approximately 20 and stayed within its specified range as the supply varied from 8 V to 12 V.",
    screenshots: [{
      src: "/projects/analog/amplifier-schematic.png",
      width: 350, height: 357,
      alt: "Original hand-drawn BJT amplifier schematic with bias network, split emitter resistor, and bypass capacitor",
      caption: "Lab 4 · Original hand-drawn common-emitter amplifier schematic.",
    }],
  },
  {
    title: "Reading a bench measurement",
    subsection: true,
    text: "In one common-emitter measurement, a 21.3 mV input produced a 2.05 V output. Dividing the amplitudes gives a gain magnitude of about 96.2. This was a separate configuration from the later design targeting a gain of 20.",
  },
  {
    title: "Reading the AC sweep",
    subsection: true,
    text: "The PSpice plot at the top of the page shows where simulated gain rolls off with frequency. The bench ratio gives gain at one operating point. A direct comparison requires matching both the circuit configuration and the frequency.",
    screenshots: [{
      lead: true,
      src: "/projects/analog/frequency-response.png",
      width: 1812, height: 853,
      alt: "Original PSpice AC sweep from the BJT amplifier lab report",
      caption: "PSpice AC sweep showing the common-emitter amplifier’s simulated frequency response.",
    }],
  },
  {
    title: "MOSFET and CMOS behavior",
    text: "Voltage-transfer measurements on CD4007 devices showed a sharper transition and lower power dissipation for the CMOS inverter than for the resistor-loaded NMOS circuit. The simplified PSpice model predicted a low output near 4 V that differed from the measured response. That discrepancy limits how closely the model can predict the switching behavior.",
  },
  {
    title: "From inverter characteristics to logic",
    subsection: true,
    text: "The design used a three-input NOR followed by an inverter to implement OR. Push buttons supplied the logic inputs, putting the measured switching characteristics to work in a multi-input circuit.",
  },
];
