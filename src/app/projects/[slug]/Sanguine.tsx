import Link from "next/link";
import type { Project } from "../../../data/projects";
import type { ProjectSection } from "../../../data/project-section";
import titles from "../projects.module.css";
import { ArticleFigure, ArticleSection, ProjectNavigation, type Neighbor } from "./Article";
import ArticleContents from "./ArticleContents";
import styles from "./article.module.css";

const sections = {
  overview: { id: "overview", title: "Project overview" },
  mechanics: { id: "mechanics", title: "Game mechanics" },
  architecture: { id: "architecture", title: "Software architecture" },
  ui: { id: "interface", title: "User interface" },
  strategies: { id: "strategies", title: "Computer-player strategies" },
  testing: { id: "testing", title: "Testing and verification" },
  takeaways: { id: "takeaways", title: "Key takeaways" },
};

function Architecture() {
  return (
    <figure className={styles.diagram}>
      <div role="img" aria-label="Red and Blue each have a Swing view and a controller. Both controllers send actions to one model and receive change notifications. The model enforces turns and delegates placement, influence and scoring to the board.">
        <div className={styles.players}>
          {["Red", "Blue"].map(side => (
            <div key={side}>
              <strong>{side} view</strong>
              <span>⇅</span>
              <strong>{side} controller</strong>
              <span>⇅</span>
            </div>
          ))}
        </div>
        <strong>Shared game model</strong>
        <small>Active player · Hands · Decks · Turn order</small>
        <span>↓</span>
        <strong>Board logic</strong>
        <small>Placement · Influence · Scoring</small>
      </div>
      <figcaption>Player actions travel down to the model. Change notifications return through both controllers to refresh the views.</figcaption>
    </figure>
  );
}

function SecurityPattern() {
  return (
    <figure className={styles.pattern}>
      <div role="img" aria-label="Security’s five-by-five grid with C at the center and I in each of the four adjacent cardinal directions. All other positions are X.">
        {["XXXXX", "XXIXX", "XICIX", "XXIXX", "XXXXX"].join("").split("").map((mark, i) => (
          <span key={i} data-mark={mark}>{mark}</span>
        ))}
      </div>
      <figcaption>Security reaches one cell in each cardinal direction. Play it on the left edge and the board ignores the mark to its left.</figcaption>
    </figure>
  );
}

export default function Sanguine({ project, previous, next }: {
  project: Project;
  previous: Neighbor;
  next: Neighbor;
}) {
  const figures = (project.sections as ProjectSection[]).flatMap(section => section.screenshots ?? []);
  const [opening, midgame, selection] = figures;
  return (
    <main id="main-content" tabIndex={-1} className={styles.page}>
      <article>
        <header className={`${titles.intro} ${styles.intro}`}>
          <Link href="/projects">← All projects</Link>
          <h1>{project.title}</h1>
          <p className={styles.meta}>Fall 2025 · Academic team project</p>
          <p className={styles.description}>A two-player strategy card game built in Java using object-oriented design, an MVC architecture, a Swing interface, and computer-controlled players.</p>
          <p className={styles.meta}>{project.tags.join(" · ")}</p>
        </header>
        <ArticleFigure image={midgame} lead caption="Red’s turn. Three pawns in the bottom row make Big, the first card in hand, playable." />

        <div className={styles.body}>
          <ArticleContents items={Object.values(sections)} />
          <ArticleSection item={sections.overview}>
            <p>In Sanguine, every card changes where the next player can move. A high-value card can win a row, but a cheaper card might open a path across the board or take a cell away from an opponent.</p>
            <p>Our CS 3100 team built the game in stages. We started with the board and its rules, then connected two Swing windows and computer players to the same model. The central design question was how to let each player explore a move without changing the game for everyone else.</p>
          </ArticleSection>

          <ArticleSection item={sections.mechanics}>
            <h3>Board setup</h3>
            <p>The board accepts any positive number of rows and an odd number of columns greater than one. Red begins with one pawn in each cell on the left edge, and Blue starts on the right. The game loads the bundled deck configuration for each side, mirrors Blue’s influence patterns horizontally, shuffles both decks, and deals five cards to each player.</p>
            <ArticleFigure image={opening} />
            <h3>Playing a turn</h3>
            <p>Red moves first. A cell needs enough friendly pawns to pay the card’s cost. In the opening hand above, Wheel costs one pawn and can go straight onto the left edge. Big costs three, so Red needs to build up a cell first.</p>
            <p>A legal play replaces the pawns with the card, removes it from the hand, and resets the consecutive pass count. The board then applies the card’s influence pattern.</p>
            <h3>Card influence patterns</h3>
            <p>Each card stores a 5×5 grid. The board aligns the center, <strong>C</strong>, with the chosen cell and translates each <strong>I</strong> into a board position. An <strong>X</strong> leaves that position unchanged.</p>
            <SecurityPattern />
            <h3>Claiming and converting cells</h3>
            <p>An empty cell gains a pawn. A friendly group gains one more, up to three. If the cell holds opposing pawns, ownership changes and the count stays the same. Two blue pawns become two red pawns in a single move. An occupied card stays in place.</p>
            <h3>Scoring and game completion</h3>
            <p>A player can pass instead of placing a card. At the turn change, the incoming player draws if the deck has cards and the hand has room. Two consecutive passes end the game, as do two empty hands with both decks exhausted.</p>
            <p>The board totals each player’s card values by row. Pawns contribute nothing. In the first screenshot, the window shows six points for Red and eleven for Blue across all rows. A row tied at four adds four to each displayed total.</p>
            <p>Our project guide describes a separate rule for deciding the winner: the player ahead in a row earns that row’s winning value, and tied rows award no points. Equal final scores produce a draw.</p>
          </ArticleSection>

          <ArticleSection item={sections.architecture}>
            <h3>Model-view-controller architecture</h3>
            <p>Each player has a Swing view and a controller. The view reads the board, hand, and scores through a read-only model interface. A click goes to the controller through a move listener, so drawing the board and changing it follow separate paths.</p>
            <Architecture />
            <h3>Shared game state</h3>
            <p>The same model tracks the active player, both hands, both decks, and the board. Each controller keeps its own pending selection. Highlighting a card in Red’s window has no effect on Blue’s board.</p>
            <h3>Controller event handling and synchronization</h3>
            <p>On confirmation, the controller checks whose turn it is and whether the player chose both a card and a cell. The model checks ownership, cost, and the target cell before the board applies the move.</p>
            <p>Both controllers subscribe to model changes before play begins so they receive the first turn notification. After a move, both refresh their windows and enable input for the active side.</p>
          </ArticleSection>

          <ArticleSection item={sections.ui}>
            <p>The window title identifies the player, and the status line shows whose turn it is. The board panel displays the active hand and both scores. Selecting a card and a cell highlights them in yellow.</p>
            <ArticleFigure image={selection} />
            <p>Press C or Enter to confirm. Press P or Space to pass and clear the selection. Keeping confirmation separate lets a player reconsider a highlighted move before committing it.</p>
          </ArticleSection>

          <ArticleSection item={sections.strategies}>
            <p>Either side can be human or computer controlled. A computer player sends its choice through the same controller actions as a human. The two strategies differ in how they search and when they stop.</p>
            <h3>First legal move</h3>
            <p><code>FillFirstStrategy</code> starts with the first card in hand and scans the board from top to bottom, left to right within each row. It moves to the next card only after exhausting the board. It returns the first legal placement and passes only when none exists.</p>
            <h3>Row-scoring strategy</h3>
            <p><code>MaximizeRowScoreStrategy</code> considers rows from the top, skipping any it already leads. For a tied or losing row, it tries cards in hand order and columns from left to right. It simulates legal moves on a copy of the model, leaving the live board untouched.</p>
            <p>The first move that puts the player ahead ends the search, even if a later card could score more. If no move takes a lead, the strategy passes even when a legal placement exists.</p>
          </ArticleSection>

          <ArticleSection item={sections.testing}>
            <h3>Game rules and controller testing</h3>
            <p>Our JUnit tests cover deck parsing, influence grids, board setup, placement costs, and scoring. Controller tests pair a real <code>SanguineModel</code> with a mock view. One assertion checks that confirming without a card and cell prompts the player to select both. Other cases exercise a card click and an out-of-turn attempt without asserting the final state.</p>
            <h3>Mock-based strategy testing</h3>
            <p>A mock model let us prescribe legal positions, row totals, and projected scores. In one first-move test, the earliest legal position was row 1, column 2 using zero-based coordinates. The test checked the returned move. Row-scoring tests covered ties, skipping a row already in the lead, and passing when no move could win a row.</p>
            <h3>Strategy transcripts and documented test results</h3>
            <p>The transcript generator walks through a scripted opening on a three-row, five-column board using cards from the deck file. The first-move transcript records positions and legality. The row-scoring transcript adds the current score, card value, and projected total.</p>
            <p>The transcripts illustrate search order. The JUnit suite exercises the strategy classes directly. Archived reports record three first-move tests and five row-scoring tests, with no failures or errors in those eight tests.</p>
          </ArticleSection>

          <ArticleSection item={sections.takeaways}>
            <p>The same boundary solved two problems for our team. A human player could preview a move in a window, and a computer player could evaluate a move on a copy. In both cases, only a confirmed action changed the shared game.</p>
            <p>The strategy tests also made the stopping rule concrete. A pass can mean that no placement is legal or that no placement wins a row. Controlling the board through a mock let us test that difference directly.</p>
          </ArticleSection>
        </div>
      </article>
      <ProjectNavigation previous={previous} next={next} />
    </main>
  );
}
