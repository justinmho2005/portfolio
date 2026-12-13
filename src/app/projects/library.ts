// Short gallery copy only. Formal titles and case studies live in data/projects.
export const library: Record<string, { title?: string; description: string }> = {
  "hexapod-robot": {
    description: "An FPGA controls three servo motors on one leg of a hexapod robot. Push buttons adjust joint positions by changing pulse widths.",
  },
  "riscv-processor": {
    title: "RISC-V-Style FPGA Processor",
    description: "A single-cycle processor built in SystemVerilog on a Xilinx Zynq FPGA. Its datapath connects instruction decoding, registers, arithmetic, memory access, and branch logic.",
  },
  "analog-circuit-design": {
    title: "Analog Circuit Design",
    description: "Circuits built with op amps, diodes, and transistors provided a way to compare hand calculations with PSpice simulations and bench measurements of gain and frequency response.",
  },
  "ecg-signal-conditioning": {
    description: "An ECG circuit amplifies and filters electrode signals before sampling. MATLAB experiments show how filtering changes the frequency spectrum of a synthetic square wave.",
  },
  "json-tagged-data": {
    title: "Property-Based Serialization Testing",
    description: "Tests built with jqwik check whether student records survive a JSON round trip and whether colors can be reconstructed from tagged integer arrays.",
  },
  "cnf-satisfiability": {
    title: "CNF Satisfiability Checker",
    description: "An OCaml solver searches for assignments that satisfy every clause in a formula. A functor supports four different representations of truth values.",
  },
  "bounded-memory-arena": {
    title: "Bounded Memory Arena",
    description: "An OCaml program computes Fibonacci numbers using a fixed pool of memory cells. It releases allocated cells even when the pool runs out of space.",
  },
  mastermind: {
    description: "A configurable Java game that tracks guesses with recursive lists. After each guess, players see how many colors match exactly and how many are in the wrong position.",
  },
  bridgit: {
    description: "Two players claim cells to connect opposite sides of a board. A depth-first search follows neighboring cells of the same color to detect a winning path.",
  },
  "arithmetic-visitors": {
    title: "Expression Tree Visitors",
    description: "Recursive Java visitors evaluate, print, mirror, and check arithmetic expression trees. Each visitor implements a different operation over the same set of nodes.",
  },
  concentration: {
    description: "A matching game that tracks guesses, elapsed time, and pairs remaining across a 52-card layout. A random seed makes the same deal reproducible for testing.",
  },
  "sparse-spreadsheet": {
    description: "A command-line spreadsheet stores only assigned cells in a Java HashMap. Row and column keys distinguish an empty cell from one explicitly set to zero.",
  },
  "simon-says": {
    description: "Players repeat a color sequence in a Java Swing interface. The controller passes each click to the model to check against the expected color.",
  },
  "generic-list-adts": {
    title: "Mutable & Immutable List ADTs",
    description: "Two generic Java lists demonstrate how mutable and immutable updates affect existing values. Both support indexed access, mapping, and conversion between the two representations.",
  },
  "credit-card-account": {
    description: "A Java model tracks charges, payments, and credit limits. Each billing cycle applies interest and calculates the next minimum payment based on balance and payment history.",
  },
};
