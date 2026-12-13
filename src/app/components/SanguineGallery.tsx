"use client";

import Image from "next/image";
import { useRef } from "react";
import styles from "./SanguineGallery.module.css";

const screenshots = [
  {
    src: "/projects/sanguine/173836.png",
    title: "Opening board",
    alt: "Red’s opening window with one red pawn in each leftmost cell, blue pawns on the right and five red cards below.",
    caption: "Red moves first on this five-row, seven-column board. The hand shows each card’s cost, score and influence pattern.",
  },
  {
    src: "/projects/sanguine/173917.png",
    title: "Selecting a move",
    alt: "Yellow highlights surround Wheel in the first hand slot and fill the leftmost cell of the middle row.",
    caption: "Wheel costs one pawn. The highlighted cell has exactly one, and the board stays unchanged until Red confirms.",
  },
  {
    src: "/projects/sanguine/174639.png",
    title: "Midgame",
    alt: "Red cards extend from the left and blue cards cluster on the right. A group of three red pawns sits in the bottom row.",
    caption: "Red now has enough pawns in the second cell of the bottom row to play Big, the three-pawn card at the left of the hand.",
  },
];

function Screenshot({ src, title, alt }: (typeof screenshots)[number]) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = (
    <span className={styles.frame}>
      <Image src={src} alt={alt} width={1917} height={1198} unoptimized />
    </span>
  );

  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()}>
        {frame}
        Open full-size screenshot
      </button>
      <dialog ref={dialog} aria-label={title}>
        <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
        <div className={styles.fullSize}>{frame}</div>
      </dialog>
    </>
  );
}

export default function SanguineGallery() {
  return (
    <section className={styles.gallery} aria-labelledby="sanguine-screens">
      <h2 id="sanguine-screens">A game in progress</h2>
      {screenshots.map((shot, index) => (
        <details key={shot.src} name="sanguine-screens" open={index === 0}>
          <summary>{shot.title}</summary>
          <figure>
            <Screenshot {...shot} />
            <figcaption>{shot.caption}</figcaption>
          </figure>
        </details>
      ))}
    </section>
  );
}
