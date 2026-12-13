"use client";

import { useId, useRef } from "react";
import hero from "../components/HomeHero.module.css";
import styles from "./resume.module.css";

export default function ResumeNotice() {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const button = `${hero.primary} ${styles.button}`;

  return (
    <>
      <button type="button" className={button} aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        Download resume
      </button>
      <dialog ref={dialog} className={styles.notice}
        aria-labelledby={id} aria-describedby={`${id}-description`}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}>
        <div>
          <h2 id={id}>Resume coming soon</h2>
          <p id={`${id}-description`}>My downloadable resume will be available soon.</p>
          <form method="dialog">
            <button className={button}>Close</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
