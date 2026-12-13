import type { ProjectSection } from "./project-section";

export const hexapodSections: ProjectSection[] = [
  {
    title: "Controlling one leg",
    text: "Completed with Preeth Somanchi for EECE 2160, Embedded Design: Enabling Robotics, this work developed FPGA-based control of the Spider robot’s servo-driven joints. Lab 4 introduced adjustable PWM generation. Lab 5 extended the design to incremental control of three joints on one leg. Our team used Intel Quartus Prime Lite and the DE10-Nano SoC.",
  },
  {
    title: "Generating the PWM signal",
    text: "The Lab 4 design uses a 50 MHz clock and a 1,000,000-cycle counter for a 20 ms PWM period. A 32-bit register stores the pulse-width value, and a comparator determines how long the output remains high. The report calculates 30,000, 75,000, and 120,000 clock cycles for 0.6 ms, 1.5 ms, and 2.4 ms pulses.",
    screenshots: [{
      src: "/projects/hexapod/pwm-schematic.png",
      width: 982, height: 461,
      alt: "A period counter, duty-cycle register, and comparator generate the servo-control signal.",
      caption: "Lab 4 · The output stays high while the counter is below the stored pulse width.",
    }],
  },
  {
    title: "Loading a target position",
    text: "A four-switch input is scaled by 3,000 and offset by 30,000. The load button commits the new value to the PWM register, so changing switches alone does not immediately move the servo. The switch mapping spans 30,000–75,000 counts, or 0.6–1.5 ms high pulses. This covers the lower half of the report’s nominal 0.6–2.4 ms servo range.",
    screenshots: [{
      src: "/projects/hexapod/servo-control.png",
      width: 1015, height: 283,
      alt: "The switch input is multiplied by 3,000 and offset by 30,000 before entering the PWM module.",
      caption: "Lab 4 · Switch inputs set the target and the load button updates the register.",
    }],
  },
  {
    title: "One update per button press",
    text: "Lab 5 uses D-flip-flop-based press detection so a press-and-release event triggers an update pulse. This avoids repeatedly applying the position increment while the button remains held. The report describes an active-low button and release-triggered behavior. It does not establish a separate mechanical debounce implementation. A 3,000-count step corresponds to 60 µs at the documented 50 MHz clock. The 60 µs value follows from the clock frequency and corrects the conversion in the Lab 5 report.",
  },
  {
    title: "Keeping commands within bounds",
    text: "A 32-bit add/subtract block proposes the next width. Comparators determine whether the candidate lies inside the configured limits, and a multiplexer selects the candidate, the unchanged current value, or the 75,000-count reset position. The bounds therefore constrain the stored command rather than relying on the operator to stop at the right point.",
  },
  {
    title: "Checking the update logic",
    text: "The Lab 5 simulation shows a reset input of zero selecting 75,000 counts. At 98,000 counts, a decrement produced 95,000. An increment would have exceeded the configured limit at 101,000, so the stored value stayed at 98,000. At 65,535, both updates were valid and produced 68,535 and 62,535.",
    screenshots: [{
      src: "/projects/hexapod/dc-update-waveform.png",
      width: 1565, height: 80,
      alt: "Archived Quartus waveform showing current duty cycle, direction, and the next duty-cycle value.",
      caption: "Lab 5 · Simulated current and next pulse widths for the selected direction.",
    }],
  },
  {
    title: "Moving three joints",
    text: "The final SpiderOneLeg design shares the board clock, update button, reset button, and direction switch across three channels. Each channel has its own enable switch, allowing one joint or a selected combination of joints to move. Reset acts across all joints regardless of enable selection. On the robot, all enabled joints incremented. With the second channel disabled, only the first and third joints decremented. Reset returned all three to the expected position.",
  },
  {
    title: "Where software enters the design",
    text: "In a separate DE1-SoC exercise, our C++ program used mmap to access the lightweight bridge. Register reads captured switches and buttons, and writes changed the LEDs. The same register interface could supply a position command while FPGA logic generates each pulse. The recorded I/O exercise used LEDs as its output.",
  },
];

export const riscvSections: ProjectSection[] = [
  {
    title: "From instructions to hardware",
    text: "This individual project connects instruction decoding, register access, arithmetic, memory, and branching in a RISC-V-style single-cycle processor. The build progressed through a series of SystemVerilog labs, turning separately tested components into a connected datapath. The custom design uses a 16-bit datapath. Its instruction format does not establish compatibility with the standard RISC-V ISA.",
  },
  {
    title: "Following an instruction",
    text: "PC Logic feeds Instruction Memory. The Mapper separates instruction fields before they reach the Instruction Decoder. The decoder exposes RegWrite, RegDst, ALUSrc1, ALUSrc2, ALUOp, MemWrite, MemToReg, and Regsrc to coordinate the datapath. Debounce logic supplies a push-button clock signal, while Virtual I/O exposes internal signals for control and observation.",
    screenshots: [{
      src: "/riscv-datapath.png",
      width: 822, height: 605,
      alt: "Original processor datapath with PC logic, instruction memory, mapper, decoder, register file, ALU, data memory, multiplexers, debounce, and VIO",
      caption: "Original processor datapath · The branch signal returns from the ALU to the program counter.",
    }],
  },
  {
    title: "Checking signed addition",
    text: "Lab 1 implemented a two-input, 16-bit adder in SystemVerilog. The sum is limited to 16 bits, while a separate overflow flag detects when same-sign operands produce a result with the opposite sign. A testbench exercised supplied vectors and additional all-zero/all-one patterns before hardware testing.",
  },
  {
    title: "Reading the hardware display",
    text: "On the PYNQ-Z2, Vivado Virtual I/O (VIO) supplied 0x0025 and 0x0045. The display showed 0x006A and the report recorded no overflow. A second reported vector, 0xA415 + 0xA555, produces 0x496A with overflow set to 1. Together, these cases illustrate checking both the numeric output and the signed-overflow flag.",
    screenshots: [{
      src: "/projects/processor/adder-hardware.jpg",
      width: 1536, height: 2048,
      alt: "Original PYNQ-Z2 hardware test showing VIO inputs 0025 and 0045 and the board display result 006A",
      caption: "Lab 1 · Hardware check of the 16-bit adder on the Zynq-7020 board.",
    }],
  },
  {
    title: "Selecting an ALU operation",
    text: "Lab 2 expanded the arithmetic block into an ALU with two signed 16-bit operands and a 4-bit operation selector. The source code implements addition, bitwise inversion, AND, OR, arithmetic right shift, left shift, zero/nonzero branch conditions, and XOR. A default case sets the result and flags to zero for unassigned select codes. Overflow is calculated for addition. Branch conditions drive a separate take_branch output, separating control information from the arithmetic result.",
    screenshots: [{
      src: "/projects/processor/alu-waveform.png",
      width: 1633, height: 948,
      alt: "Original Lab 2 Vivado waveform showing ALU operands, operation selector, result, overflow, and branch output",
      caption: "Lab 2 · Vivado simulation of the ALU result, overflow flag and branch decision.",
    }],
  },
  {
    title: "Register storage and operand selection",
    text: "Lab 3 integrated an eight-register, 16-bit register file with the ALU and two multiplexers. The source uses clocked writes with a write-enable signal, reset-to-zero behavior, and combinational reads. The multiplexers choose between register values, zero, and an immediate operand. The integration test writes 12 and 17 into registers 2 and 3, reads them back, and routes both values through the ALU to produce 29.",
  },
  {
    title: "Data memory and write-back",
    text: "Lab 4 added a Vivado memory IP core to a supplied top-level module and aligned its connections with the datapath. The ALU provides the memory address, a register output supplies write data, and a write-back multiplexer selects either the ALU result or memory output. The VIO configuration was extended to control register writes, operand selection, memory writes, addresses, and write-back selection. Hardware sequences then exercised register-to-memory stores and memory-to-register loads.",
  },
  {
    title: "Sharing the datapath",
    text: "A load and an arithmetic instruction share the ALU and register write port. For a load, the ALU supplies an address and the write-back multiplexer selects memory data. For arithmetic, it selects the ALU result directly. A branch instead sends a decision back to the program counter.",
  },
  {
    title: "Component and program checks",
    text: "Labs 1–2 describe SystemVerilog testbenches, Vivado waveforms, and checks on the PYNQ board. Lab 3 documents register-file/ALU integration in simulation. Lab 4 explicitly used hardware testing without a separate simulation run. The reports record matching adder and ALU outputs and correct data-memory behavior. I also wrote and ran assembly programs to exercise instructions and branching. The numerical results above come from component tests. The datapath diagram shows how those components connect in the complete processor.",
  },
];

export const ecgSections: ProjectSection[] = [
  {
    title: "Amplifying the electrode signal",
    text: "Lab 14 powered the AD627 from two 1.5 V batteries to create ±1.5 V rails. The REF pin was connected to ground, and supply bypass capacitors reduced supply noise and transients. This established the operating conditions before the signal tests. A 10 Hz sine wave was applied to one input while the other was grounded. Comparing approximately 30 mV peak-to-peak input with 750 mV peak-to-peak output gave a differential gain near 25.",
  },
  {
    title: "Measuring bandwidth and rejection",
    text: "The input frequency was increased until the gain fell to approximately 0.707 of its maximum. A separate test drove both inputs with the same signal to estimate common-mode gain. The report gives approximately 8 kHz bandwidth and 82 dB common-mode rejection. The measured common-mode gain was approximately 0.002. Comparing it with the differential gain of about 25 gives the reported rejection ratio.",
  },
  {
    title: "Controlling baseline drift",
    text: "After the amplifier tests, electrodes replaced the function generator. Lab 15 identifies electrode contact potentials as a source of DC offset, motivating the 0.5 Hz high-pass stage. The LT1490 was selected for operation near the low-voltage supply rails and low input bias current. The high-pass stage retained unity gain to limit saturation risk. The low-pass stage added gain near 2 while attenuating higher-frequency content. Cascading the stages targeted approximately 0.5–34 Hz before sampling.",
  },
  {
    title: "Filtering before sampling",
    text: "The high-pass stage reduces slow baseline changes that would otherwise consume input range. The low-pass stage limits higher frequencies before conversion. Once clipping or aliasing occurs, processing the samples cannot reliably recover the original waveform. Lab 15 reports reduced baseline drift and high-frequency noise with the ECG waveform preserved. The report gives no quantitative before-and-after comparison.",
  },
  {
    title: "Acquiring the ECG",
    text: "Lab 15 reports sampling the conditioned signal with an NI USB-6001 and importing it into MATLAB. Its conclusion says the team did not process the signals in MATLAB. The acquisition and import are documented separately from the filtering exercises below.",
  },
  {
    title: "Sampling a known input",
    text: "In Lab 8, the team configured a National Instruments USB-DAQ in MATLAB and sampled a 500 Hz sine wave at 10,000 samples per second for 0.01 seconds. Separate audio tests compared 20 kHz, 5 kHz, and 1 kHz sampling, with the lower-rate recordings sounding increasingly different from the source. These settings belong to the earlier sampling exercises. The reports do not confirm them as the ECG acquisition settings.",
  },
  {
    title: "Simulating the filter response",
    text: "In a separate Lab 10 exercise, LTspice AC sweeps of an LT1490 low-pass circuit produced cutoff values of 158.5 Hz and 159.1 Hz at two input amplitudes. Square-wave tests showed rounded transitions for the low-pass configuration and edge-focused responses for the high-pass configuration. These are simulation results for the earlier exercise.",
  },
  {
    title: "Filtering a synthetic square wave",
    text: "The Lab 13 process transforms a signal with an FFT, multiplies its spectrum by a filter transfer function, and transforms it back into the time domain. Tests included a 10 Hz low-pass cutoff, a 50 Hz high-pass cutoff, and a 10 Hz band-pass center with Q = 100. The band-pass exercise isolated the fundamental component of a synthetic square wave.",
    screenshots: [{
      src: "/projects/ecg/synthetic-filtering.png",
      width: 1245, height: 492,
      alt: "Original Lab 13 MATLAB plots comparing a synthetic square wave, its original and filtered spectra, and the filtered time-domain output",
      caption: "Lab 13 · MATLAB plots of a synthetic square wave and its spectrum before and after filtering.",
    }],
  },
];

export const analogSections: ProjectSection[] = [
  {
    title: "From calculations to bench measurements",
    text: "The five lab reports use measured component values to predict how the circuits will behave. Resistor values and transistor node voltages support calculations of current, bias conditions, and expected gain. Oscilloscope measurements test gain, phase, clipping, and frequency response. PSpice operating-point, transient, AC-sweep, and DC-sweep analyses provide separate model-based comparisons.",
  },
  {
    title: "Op-amp gain and loading",
    text: "Lab 1 explored LM741 inverting and non-inverting circuits, including gain, phase shift, clipping, slew rate, and load effects. The report gives a measured gain magnitude of 11.19 against a theoretical value of 10 for the inverting circuit, and 102.5 against 101 for the non-inverting amplifier. PSpice simulations supported comparison with the experimental behavior. Replacing the high-impedance piezoelectric load with an 8 Ω speaker produced no audible output.",
  },
  {
    title: "A staged voltage indicator",
    text: "Lab 2 used diodes and Zener diodes to activate LEDs in four voltage bands. The design targeted 0–2 V, 2–8 V, 8–17 V and 17–24 V. The lab report records that the indicator met those specifications.",
  },
  {
    title: "A light-sensitive switch",
    text: "The Lab 3 night light uses a CdS photocell in the transistor’s base-bias network. In darkness, its higher resistance allows the transistor to turn on and drive the LED. Illumination lowers the resistance and turns the LED off. The capacitor slows the base-voltage response so the light condition must persist before the output changes. The measured photocell resistance rose from 2.65 kΩ in light to 175 kΩ in darkness. A 100 µF capacitor delayed the response by roughly one second.",
    screenshots: [{
      src: "/projects/analog/night-light-schematic.png",
      width: 456, height: 445,
      alt: "Original automatic night-light schematic with 10 V supply, transistor, LED, photocell and 100 microfarad timing capacitor",
      caption: "Lab 3 · The photocell and capacitor control the transistor that drives the LED.",
    }],
  },
  {
    title: "Balancing gain and stability",
    text: "Lab 4 investigated common-emitter amplifier gain, clipping, supply sensitivity, and frequency response. Emitter resistance improved stability while reducing gain. A bypass capacitor increased AC gain while retaining the DC bias network. The report documents a final amplifier targeting a gain of approximately 20, with measured gain remaining within the required range across supplies from 8 V to 12 V.",
    screenshots: [{
      src: "/projects/analog/amplifier-schematic.png",
      width: 350, height: 357,
      alt: "Original hand-drawn BJT amplifier schematic with bias network, split emitter resistor, and bypass capacitor",
      caption: "Lab 4 · Original hand-drawn common-emitter amplifier schematic.",
    }],
  },
  {
    title: "Reading a bench measurement",
    text: "In one common-emitter measurement, a 21.3 mV input produced a 2.05 V output. Dividing the amplitudes gives a gain magnitude of about 96.2. This was a separate configuration from the later design targeting a gain of 20.",
  },
  {
    title: "Reading the AC sweep",
    text: "The PSpice sweep varies frequency to show where the simulated gain rolls off. The bench amplitude ratio gives gain at a single operating point. Comparing the two requires the same circuit configuration and frequency.",
    screenshots: [{
      src: "/projects/analog/frequency-response.png",
      width: 1536, height: 1024,
      alt: "Original PSpice AC sweep from the BJT amplifier lab report",
      caption: "Lab 4 · PSpice simulation of gain versus frequency.",
    }],
  },
  {
    title: "Comparing transistor models",
    text: "Lab 5 measured inverter voltage-transfer characteristics, extracted device parameters, and examined switching and amplification. The report describes a sharper transition and reduced power dissipation for the CMOS inverter compared with the resistor-loaded MOSFET circuit. It also documents differences between the simplified PSpice transistor model and the measured device. The simplified PSpice model predicted a low output near 4 V that differed from the measured hardware response.",
  },
  {
    title: "From inverter characteristics to logic",
    text: "Lab 5 used CD4007 MOSFETs to examine resistor-loaded NMOS and complementary CMOS inverter behavior. The design portion then implemented a three-input OR function using a three-input NOR followed by an inverter, with push-button inputs. This connects device-level characterization to digital logic construction.",
  },
];
