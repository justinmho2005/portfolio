"use client";

import Image from "next/image";
import { useRef } from "react";
import styles from "./CroppedScreenshot.module.css";

export default function CroppedScreenshot({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = (
    <span className={styles.frame}>
      <Image src={src} alt={alt} width={1917} height={1198} unoptimized />
    </span>
  );

  return (
    <>
      <button className={styles.open} type="button" onClick={() => dialog.current?.showModal()}>
        {frame}
        Open full size ↗
      </button>
      <dialog className={styles.dialog} ref={dialog} aria-label={alt}>
        <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
        <div className={styles.fullSize}>{frame}</div>
      </dialog>
    </>
  );
}
