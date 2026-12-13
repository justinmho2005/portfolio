const cs3100 = "CS 3100 · Fall 2025";
const cs2510 = "CS 2510 · Fall 2024";

export const coursework = [
  {
    slug: "sanguine",
    title: "Sanguine Strategy Game",
    category: cs3100,
    tags: ["Java", "Swing", "JUnit", "Gradle"],
    summary: "Our team paired an object-oriented game model with a Swing interface, MVC event listeners and basic computer-player strategies.",
    sections: [
      {
        title: "A card changes where you can play next",
        text: "Our CS 3100 team built Sanguine, a two-player strategy game in which Red and Blue compete for space on a grid. Each card has a cost, a point value and a pattern that affects nearby cells. A high-value card can help win the game, but a cheaper card might open a route across the board or take away an opponent’s next move.",
      },
      {
        title: "Setting up the board",
        text: "The model tracks the active player, two decks, two hands and a board of cells. The board takes a positive row count and an odd number of columns greater than one. Red starts with a pawn in each cell along the left edge and Blue starts on the right. The game loads the bundled deck configuration for each side, mirrors Blue’s influence patterns horizontally, shuffles the decks and deals five cards to each player.",
        screenshots: [{
          src: "/projects/sanguine/173836.png",
          width: 1917, height: 1198,
          cropTaskbar: true,
          alt: "Red’s opening window with one red pawn in each leftmost cell, blue pawns on the right and five red cards below.",
          caption: "Red moves first on this five-row, seven-column board. The hand shows each card’s cost, score and influence pattern.",
        }],
      },
      {
        title: "Playing a turn",
        text: "Red goes first. To play a card, the cell must contain enough friendly pawns to cover its cost. In the opening hand shown above, Wheel costs one pawn and Big costs three. Wheel can go straight onto the left edge. Big has to wait until Red builds up a cell. Playing a card replaces the pawns there, removes the card from the hand and resets the consecutive pass count.",
      },
      {
        title: "Reading the 5×5 influence pattern",
        text: "On each card, C marks the center, I marks an affected cell and X leaves a cell alone. The board lines up C with the chosen cell and translates each I into a board position. Security, for example, reaches one space up, down, left and right. At the left edge its leftward mark falls outside the board and is ignored.",
      },
      {
        title: "Claiming or converting a cell",
        text: "The same influence mark has different effects depending on what it reaches. An empty cell gains a pawn. A friendly group gains another pawn. Two opposing pawns become two friendly pawns, preserving the count while changing who can use them. A card already on the board stays put.",
        screenshots: [{
          src: "/projects/sanguine/174639.png",
          width: 1917, height: 1198,
          cropTaskbar: true,
          alt: "Red cards extend from the left and blue cards cluster on the right. A group of three red pawns sits in the bottom row.",
          caption: "Red now has enough pawns in the second cell of the bottom row to play Big, the three-pawn card at the left of the hand.",
        }],
      },
      {
        title: "Passing, scoring and ending the game",
        text: "A player can pass instead of playing. At the turn change, the incoming player draws if their deck has cards and their hand has room. Play ends after two consecutive passes or when both hands and both decks are empty. The board sums each player’s card values by row, then adds that player’s row totals. Pawns score zero. A row tied at four adds four to each side. Equal final totals end the game in a draw.",
      },
      {
        title: "Two windows, one game",
        text: "Each player has a Swing window and a controller connected to the same model. The window title identifies the player, the status line says whose turn it is and the board panel shows the active hand and both scores. Click a card and a cell to highlight them in yellow. Press C or Enter to confirm, or P or Space to pass and clear the selection.",
        screenshots: [{
          src: "/projects/sanguine/173917.png",
          width: 1917, height: 1198,
          cropTaskbar: true,
          alt: "Yellow highlights surround Wheel in the first hand slot and fill the leftmost cell of the middle row.",
          caption: "Wheel costs one pawn. The highlighted cell has exactly one, and the board stays unchanged until Red confirms.",
        }],
      },
      {
        title: "How the interface stays in sync",
        text: "Each controller listens for moves from its view and changes from the model. It keeps selections local until confirmation, checks the turn and asks for any missing selection. The model checks the play and the board applies the card’s effects. When the model notifies its listeners, both controllers refresh their windows and enable input for the active side.",
      },
      {
        title: "Choosing the first legal move",
        text: "Either side can be human or computer controlled. FillFirstStrategy takes the first card in hand and checks cells from left to right, starting at the top row. It tries the next card only after exhausting the board for the current one. It returns the first legal placement or passes if none exists. The computer sends its choice through the same controller actions as a human player.",
      },
      {
        title: "Choosing a move that takes the lead",
        text: "MaximizeRowScoreStrategy starts with the top row and skips rows it already leads. In a tied or losing row it checks cards in hand order, then columns from left to right. It simulates legal moves on a copy of the model and takes the first one that puts its row score above the opponent’s. It stops at that first lead, even if another card would score more. It can pass with legal moves available if none takes the lead.",
      },
      {
        title: "Testing the rules and controls",
        text: "JUnit tests cover deck parsing, influence grids, board setup, placement costs and scoring. The controller tests pair a real SanguineModel with a mock view. One assertion checks that confirming without a card and cell prompts the player to select both. Other cases exercise a card click and an out-of-turn attempt without asserting their final state.",
      },
      {
        title: "Tracing a computer turn",
        text: "A mock model lets tests control legal positions, row totals and projected scores. One Fill First test makes the first valid position row 1, column 2 in zero-based coordinates and checks the returned move. Row strategy tests cover tied rows, skipping a lead and passing when no move can win a row. The archived JUnit reports record three Fill First tests and five row strategy tests with no failures or errors.",
      },
      {
        title: "What the strategy transcripts show",
        text: "The transcript generator walks through a sample opening on a three-row, five-column board using cards from the deck file. The Fill First walkthrough records positions and legality. The row walkthrough also shows the current score, a card’s value and the projected total. These scripted examples explain the search order. The JUnit tests exercise the strategy classes directly.",
      },
    ],
  },
  {
    slug: "klondike",
    title: "Klondike Solitaire: Basic and Whitehead Variants",
    category: cs3100,
    tags: ["Java", "JUnit", "Gradle"],
    summary: "A factory selects Basic or Whitehead rules. Both variants share an abstract model, a text controller and a view, with JUnit tests.",
    sections: [
      {
        title: "Two rule sets, one interface",
        text: "I built Basic and Whitehead Klondike around the same text commands. Both games need to deal a deck, track the draw pile, and move cards to foundations. They disagree about which cards a player can see and which moves are legal.\n\nA factory reads the first command-line argument, basic or whitehead, to select the concrete model. Two optional numbers set the tableau pile count and the number of visible draw cards. For example, whitehead 7 3 selects Whitehead with seven piles and three visible draw cards.",
      },
      {
        title: "Shared model and variant rules",
        text: "The shared abstract model checks that the deck can supply the triangular deal and that suit runs start at aces and have consistent lengths. It deals one card to the first tableau pile, two to the second and so on. The remaining cards form the draw pile. The view shows a window into that pile, with the first draw card available to play. Discarding rotates it out of the way.",
      },
      {
        title: "Legal moves and visibility",
        subsection: true,
        text: "Basic exposes the last card of each tableau pile at the deal. A descending move must alternate colors, and only a king can start an empty pile. Whitehead deals every tableau card face up, builds down in the same color and allows any rank on an empty pile. For example, a red six can go on a black seven in Basic or a red seven in Whitehead.",
        screenshots: [
          {
            lead: true,
            src: "/projects/klondike/basic.png",
            width: 606, height: 237,
            alt: "Basic Klondike with seven piles. The seventh pile shows six question marks above the two of hearts.",
            caption: "Basic uses question marks for hidden cards. Only the exposed card in each pile is visible.",
          },
          {
            src: "/projects/klondike/whitehead.png",
            width: 656, height: 238,
            alt: "Whitehead Klondike with all seven columns face up and the two of hearts at the bottom of the last pile.",
            caption: "Whitehead reveals every rank and suit. The draw and empty foundations match the opening Basic board.",
          },
        ],
      },
      {
        title: "Scoring and completion",
        subsection: true,
        text: "Both games start a foundation with an ace and build upward in the same suit. The score counts cards across all foundations. The model checks for available moves from the tableau and draw. When play ends, the controller compares the score with the deck size to distinguish a win from a game that ended with cards still outside the foundations.",
      },
      {
        title: "From a text command to a move",
        text: "The ace of clubs is exposed in the first pile of both example deals. The command mpf 1 1 asks the controller to move it to the first foundation. The model checks the pile indices and foundation rule. If accepted, the score increases by one and the view renders the ace in its new position.\n\nAn illegal move produces feedback and a new prompt. The controller also accepts q while waiting for a pile number, so it needs to recognize a quit request at each step of parsing.",
      },
      {
        title: "JUnit tests and edge cases",
        text: "JUnit tests cover pile operations, model behavior, controller input, board rendering and factory selection. Whitehead cases check the face-up deal, unchanged foundation rules and rejection of a second start. Controller cases include quitting before a move and quitting while the controller is still reading its arguments. Keeping these checks separate helps distinguish a rule error from a parsing or display error.",
      },
    ],
  },
  {
    slug: "mastermind",
    title: "Mastermind Code-Breaking Game",
    category: cs2510,
    tags: ["Java", "Javalib", "Recursive data structures"],
    summary: "Players use keyboard controls to enter guesses and narrow down a hidden code in a configurable game.",
    sections: [
      {
        title: "Generating a playable secret",
        text: "The game accepts a code length, guess limit, color bank and duplicate-color setting. It rejects an empty palette, nonpositive limits and a code longer than the available palette when repeats are disabled. A recursive generator picks a random color and removes it from the remaining choices only when repeats are forbidden.",
      },
      {
        title: "Exact and misplaced matches",
        text: "Recursive lists hold the pegs in a guess and the history of submitted rows. Feedback counts pegs in the correct position separately from colors present elsewhere in the secret. Swapping two distinct colors can preserve the set of colors while changing both counts.\n\nNumber keys add a color to the current row. Backspace removes the latest choice, and Enter submits a complete row for evaluation.",
      },
      {
        title: "Ending a round and checking feedback",
        text: "Matching the secret wins the round. A final unsuccessful guess triggers the loss state. The examples check empty and populated lists, code equality, exact and misplaced counts, palette indexing and color removal.",
      },
    ],
  },
  {
    slug: "bridgit",
    title: "BridgIt Connection Game",
    category: cs2510,
    tags: ["Java", "Javalib", "Depth-first search"],
    summary: "Two players alternate moves on a grid, each trying to connect opposite sides of the board.",
    sections: [
      {
        title: "Setting up two crossing paths",
        text: "The game accepts odd grid sizes of at least three. Alternating rows and columns establish the starting colors and white spaces. A click on a white cell claims it for the current player and changes turns. Occupied cells cannot be reclaimed.",
      },
      {
        title: "Searching from each player’s starting edge",
        text: "Pink connects left to right, while magenta connects top to bottom. The game starts a depth-first search at matching cells on the appropriate edge. It follows same-color neighbors above, below, left and right, marking each visited cell so cycles cannot send the search back through the same path.",
      },
      {
        title: "Winning paths and stopping conditions",
        text: "A path can turn or branch, so counting claimed cells would miss the shape of the connection. Reaching the target edge ends the search successfully. The game displays a winner message and stops accepting further moves.",
      },
    ],
  },
  {
    slug: "arithmetic-visitors",
    title: "Arithmetic Expression Tree Visitors",
    category: cs2510,
    tags: ["Java", "Visitor pattern", "Recursion"],
    summary: "Recursive visitors evaluate, format, mirror and check arithmetic expressions stored as trees.",
    sections: [
      {
        title: "An expression as a tree",
        text: "A constant is a leaf, negation and squaring have one child, and arithmetic operations have two. Each node dispatches to the matching visitor method. The evaluator combines child values, while the printer builds parenthesized prefix text such as ( plus 20.0 100.0 ).",
      },
      {
        title: "Changing structure or checking values",
        text: "The mirror visitor rebuilds binary nodes with the operands reversed. Mirroring subtraction changes which value is subtracted, so operand order matters. The even-number visitor checks the constants throughout the tree. A sum of two odd constants can evaluate to an even result and still fail that check.",
      },
      {
        title: "Failures and examples",
        text: "Evaluation raises an arithmetic exception for division by zero and rejects unknown operations. The printer can still render a division by zero because it never executes the operation. The examples check evaluation, nested formatting, mirrored operand order and even-number checks.",
      },
    ],
  },
  {
    slug: "concentration",
    title: "Concentration Card-Matching Game",
    category: cs2510,
    tags: ["Java", "Javalib"],
    summary: "A memory game with a 52-card layout, pair guesses, a running score and a timer.",
    sections: [
      {
        title: "Dealing a repeatable board",
        text: "The game shuffles a 52-card deck into four rows of thirteen. A second setup accepts a random seed, making it possible to reproduce the same layout when checking interactions.",
      },
      {
        title: "Card identity versus a match",
        text: "Mouse coordinates identify the selected row and column. The game tracks face-up cards and the current guess so one card cannot fill both positions. Two different suits of the same rank form a pair. Examples check that two aces match while still counting as distinct cards.",
      },
      {
        title: "Tracking a round and resetting state",
        text: "The display tracks guesses, elapsed time, pairs found and pairs remaining. Finding all 26 pairs ends the round. Pressing R clears the deck, rows and current selection, then shuffles and deals the board again.",
      },
    ],
  },
];

export const additionalCoursework = [
  {
    slug: "sparse-spreadsheet",
    title: "Sparse Spreadsheet",
    category: cs3100,
    tags: ["Java", "HashMap", "Text I/O"],
    summary: "A spreadsheet with text commands and a sparse storage model.",
    sections: [
      {
        title: "Storing only assigned cells",
        text: "A HashMap uses a row and column pair as its key. An unset cell reads as 0.0, but a separate membership check distinguishes it from a cell explicitly assigned zero. Negative coordinates are rejected. Assigning a cell extends the height and width to include its position without allocating the intervening rectangle.",
      },
      {
        title: "Command parsing and verification",
        text: "The text controller translates assign-value B 2 200 into a write at zero-based row 1, column 1. A print-value command uses the same conversion. Tests send scripted input to a mock sheet and inspect the calls, isolating coordinate translation from storage. Other tests check the welcome and farewell messages.",
      },
    ],
  },
  {
    slug: "simon-says",
    title: "Simon Says",
    category: cs3100,
    tags: ["Java", "Swing"],
    summary: "A sequence game in which players repeat a pattern with mouse clicks.",
    sections: [
      {
        title: "Building the sequence",
        text: "A builder accepts an explicit starting sequence or generates one from a requested length. Supplying the random source makes the choices controllable during setup. The model exposes a read-only sequence so the view can display the pattern without editing it.",
      },
      {
        title: "Handling clicks and sequence changes",
        text: "The panel reports a selected color on mouse release. The controller passes it to the model, which checks the next expected position. A correct click advances the display. Completing the sequence adds a random color and returns the index to the start. A wrong click resets the index and prompts the panel to display an error and reload the sequence.",
      },
    ],
  },
  {
    slug: "generic-list-adts",
    title: "Mutable and Immutable Generic List ADTs",
    category: cs3100,
    tags: ["Java", "Generics", "Recursion"],
    summary: "Two generic list abstractions explore how updates affect existing data.",
    sections: [
      {
        title: "Two ways to update a list",
        text: "Both interfaces support size and indexed access. The mutable implementation wraps a recursive list with front, back and indexed insertion plus removal. The immutable implementation exposes no such edits. Its builder accumulates elements and copies the list at build time so later additions to the builder do not extend an earlier result.",
      },
      {
        title: "Conversion, mapping, and order",
        text: "Converting a mutable list walks its elements in index order and appends them to the immutable builder. The reverse conversion produces a mutable list. Mapping applies a function to each element in order and can change the element type. Tests cover builder insertion, mapping, mutable operations and conversion.",
      },
    ],
  },
  {
    slug: "credit-card-account",
    title: "Credit Card Account Model",
    category: cs3100,
    tags: ["Java", "State modeling"],
    summary: "A stateful account model for charges, payments and billing cycles.",
    sections: [
      {
        title: "Tracking a payment cycle",
        text: "The model validates the initial limit, APR and fee. A charge that would reach or exceed the limit leaves the balance unchanged. Payments update both the balance and the amount paid this cycle, which the account compares with the minimum due.",
      },
      {
        title: "Interest and minimum payments",
        text: "Cycle processing applies interest using the stored APR. For a balance at or below 50, the next minimum is the balance. For larger balances, missing the prior minimum adds interest and a late fee to the percentage-based minimum. The public tests exercise expenses, payments, limit increases and cycle processing.",
      },
    ],
  },
];

const cs2800 = "CS 2800 · Spring 2026";

export const compilerProject = {
  slug: "mini-language-compiler",
  title: "Mini-Language Interpreter and Stack-Machine Compiler",
  category: cs2800 + " · Homeworks 10–11",
  tags: ["OCaml"],
  summary: "An interpreter evaluates programs directly. A compiler translates expressions, variable assignments, conditionals and loops for a stack-based virtual machine.",
  sections: [
    {
      title: "One language, two execution paths",
      text: "I built an interpreter and a compiler for the same small imperative language in OCaml. Both start with a tree of expressions and commands. Expressions describe values, variable references, and operations. Commands describe assignments, sequences, branches, and loops.\n\nA countdown from two makes the difference between the two paths visible. The interpreter can revisit the loop’s guard directly in the tree. The compiler has to turn that same loop into a flat sequence of instructions and tell the machine where to jump.",
      diagram: {
        source: "Expression and command tree",
        paths: [
          { label: "Interpreter", detail: "Evaluate nodes in the current environment" },
          { label: "Compiler", detail: "Emit instructions for the stack machine" },
        ],
        result: "Compare final variable values",
        caption: "The interpreter executes the tree directly. On the compiled path, the virtual machine executes the generated instructions before the comparison.",
      },
    },
    {
      title: "Interpreter and variable bindings",
      text: "The interpreter keeps a string-keyed environment. When it encounters an assignment, it evaluates the right-hand side using the current bindings, then updates the target variable. That order lets the countdown read the old value of n before replacing it.\n\nA sequence passes the first command’s resulting environment to the second. A conditional evaluates one branch. A loop tests its guard again using the environment returned by the body.",
    },
    {
      title: "Stack-machine instructions",
      text: "The expression compiler emits Push for literals and Get for variables. It compiles arguments before emitting PrimOp for addition, multiplication, subtraction, equality, or greater-than comparison. The countdown’s update, n := n − 1, takes four instructions. Set stores the result back in the environment.",
      example: 'StackLang.Get "n";\nStackLang.Push 1;\nStackLang.PrimOp Sub;\nStackLang.Set "n";',
    },
    {
      title: "Why operand order matters",
      subsection: true,
      text: "The program counter selects the next instruction. The environment holds named values between commands, while the operand stack holds intermediate results. Starting with n equal to 2, the stack receives 2 and then 1. Subtraction pops 1 first, so the machine uses the second value popped as the left operand. Reversing them would give −1 instead of 1, a mistake that addition alone would hide.",
    },
    {
      title: "Branches, loops, and jump labels",
      text: "A conditional needs two destinations. JumpIfZero consumes the guard and sends a false result to the alternative branch. An unconditional Jump skips that branch after the true branch runs. Each conditional receives fresh labels so a nested branch cannot reuse an outer destination.\n\nIn the compiled countdown shown at the top of the page, label 48 marks the guard. A positive value of n lets the body run and jump back to 48. When n reaches zero, JumpIfZero transfers control to label 49.",
      screenshots: [{
        lead: true,
        src: "/projects/mini-language-compiler/while-loop.png",
        width: 1917, height: 212,
        focusLeft: true,
        alt: "OCaml output for compile_cmd while_cmd initializes n to 2, tests n greater than zero, subtracts one and jumps back to label 48.",
        caption: "Label 48 starts the loop test. JumpIfZero exits at label 49 when n is no longer positive.",
      }],
    },
    {
      title: "Checking the two execution paths",
      text: "The test_compile helper starts both runs with empty environments and returns the final value of a chosen variable from each. The conditional example checks result after comparing x and y. The loop example checks n after counting down from two. The Fibonacci example repeatedly adds two running values and shifts them forward. Its helper compares sum for each input in a range.",
    },
    {
      title: "Fibonacci results",
      subsection: true,
      text: "In each pair, the interpreter’s result comes first and the stack machine’s result comes second. Some means the variable was present in the final environment. The two values agree for all eight inputs shown. That checks agreement on this example, without establishing that every program compiles correctly.",
      screenshots: [{
        src: "/projects/mini-language-compiler/fibonacci.png",
        width: 1905, height: 142,
        focusLeft: true,
        alt: "test_fib_cmd 8 returns matching pairs for the values 0, 0, 1, 2, 3, 5, 8 and 13.",
        caption: "For inputs 0 through 7, each pair matches. The last pair is (Some 13, Some 13).",
      }],
    },
  ],
};

export const cs2800Projects = [
  {
    slug: "json-tagged-data",
    title: "Property-Based JSON and Tagged-Data Serialization",
    category: cs2800 + " · Homework 12",
    tags: ["Java", "jqwik", "Jackson", "JUnit"],
    summary: "Property-based checks explore what survives a round trip through JSON or a tagged integer array.",
    sections: [
      {
        title: "Student maps as JSON",
        text: "jqwik generates maps of up to ten entries with string keys and student records. Each record brings together a name, interests and an address. A property uses Jackson to serialize each map to JSON and deserialize it back into a student map, then compares the reconstructed map with the original. Jackson receives a TypeReference for the entire map so it knows to reconstruct Student values.",
      },
      {
        title: "Tagged color values",
        text: "A sealed Color interface has three variants. For example, an RGB triple is stored as four integers, with a tag before the three channels. The first integer identifies a named color (0), RGB (1) or CMYK (2). The remaining integers hold a name index or channel values. The decoder rejects empty arrays, unknown tags, incorrect lengths and invalid name indices.",
      },
      {
        title: "Round trips and invalid inputs",
        text: "One property packs a generated color, unpacks it and checks equality with the original. Another starts with an arbitrary integer array. It accepts an IllegalArgumentException from decoding or checks that repacking the decoded color reproduces the array.",
      },
    ],
  },
  {
    slug: "cnf-satisfiability",
    title: "Generic CNF Satisfiability Checker",
    category: cs2800 + " · Homework 6",
    tags: ["OCaml", "Functors", "Propositional logic"],
    summary: "An exhaustive search for a satisfying assignment, with four ways to represent truth values.",
    sections: [
      {
        title: "Satisfying a formula",
        text: "A formula in conjunctive normal form requires every clause to hold. Each clause needs at least one true literal. The checker enumerates assignments and substitutes the assigned values for positive literals. For negative literals it applies the chosen representation’s negation operation.\n\nFor example, consider (x ∨ y) ∧ (¬x ∨ y). With x true and y false, the first clause holds but the second fails. Setting y to true satisfies both clauses regardless of x.",
      },
      {
        title: "One search, four representations",
        text: "The Sat functor takes a module that supplies truth values and logical operations. The same search can use Booleans, 1 and 0, the strings “true” and “false”, or records containing singleton and empty lists. Only the supplied module needs to know how to negate a value in its representation.",
      },
      {
        title: "Verification and search cost",
        text: "An assertion compares the assignments generated for three variables and two possible values with an explicit list of eight combinations. Separate conversion properties describe how a truth value should survive a round trip between representations.\n\nThe checker builds the full assignment list before searching it. Each additional variable doubles the number of assignments, so even a match on the first attempt still requires exponential storage.",
      },
    ],
  },
  {
    slug: "bounded-memory-arena",
    title: "Bounded Memory Arena and Fibonacci Computation",
    category: cs2800 + " · Homework 9",
    tags: ["OCaml", "Memory management", "Fibonacci"],
    summary: "A Fibonacci computation uses a fixed pool of cells and releases them even when space runs out.",
    sections: [
      {
        title: "Managing slots",
        text: "Allocation scans a fixed-capacity array for an empty slot and returns its index as a reference. Freeing a cell makes its slot available for reuse. Separate counters track available space and allocations. Reads and writes return None for an out-of-range index or a slot that has been freed.",
      },
      {
        title: "Fibonacci under a fixed capacity",
        text: "To compute Fibonacci at index n, the program requests cells for indices zero through n. If space runs out, it releases the cells it secured and returns None. With enough space, it writes the base values, reads the preceding two cells to compute each subsequent value and frees the slots after reading the result.",
      },
      {
        title: "Checking for leaks",
        text: "The leakage_free helper compares free space before and after a function runs. A second helper measures the change in the allocation counter. Together they distinguish a computation that never allocated a cell from one that allocated temporary storage and released it.",
      },
    ],
  },
];
