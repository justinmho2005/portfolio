"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { primaryResume, primaryResumeFilename } from "../../data/resumes";
import styles from "./ResumePreview.module.css";

const ResumeDocument = dynamic(() => import("./ResumeDocument"), {
  ssr: false,
  loading: ({ error }) => <p role="status">{error ? "Preview unavailable." : "Loading resume…"}</p>,
});

type Props = {
  href?: string;
  className?: string;
  children?: string;
};

export default function ResumePreview({ href = primaryResume.href, className, children = "View Resume" }: Props) {
  const trigger = useRef<HTMLAnchorElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  function close() {
    const modal = dialog.current;
    if (!modal || modal.dataset.closing) return;
    modal.dataset.closing = "true";
    const fade = modal.getAnimations().find(animation =>
      animation instanceof CSSTransition && animation.transitionProperty === "opacity"
    );
    if (fade) fade.finished.then(() => modal.close(), () => modal.close());
    else modal.close();
  }

  return (
    <>
      <a
        ref={trigger}
        className={className}
        href={href}
        aria-haspopup="dialog"
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
              !window.HTMLDialogElement?.prototype.showModal) return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>
      {open && createPortal(
        <dialog
          className={styles.dialog}
          ref={dialog}
          aria-label={children === "View Resume" ? "Resume" : children + " resume"}
          onCancel={event => { event.preventDefault(); close(); }}
          onClick={event => { if (event.target === event.currentTarget) close(); }}
          onClose={() => {
            setOpen(false);
            setZoom(100);
            trigger.current?.focus({ preventScroll: true });
          }}
        >
          <div className={styles.panel}>
            <header>
              <strong>Resume</strong>
              <a className={styles.download} href={href} download={href === primaryResume.href ? primaryResumeFilename : true}>
                Download PDF
              </a>
              <button type="button" aria-label="Close resume" onClick={close}>×</button>
            </header>
            <div className={styles.viewport} tabIndex={0} role="region" aria-label="Resume preview">
              <ResumeDocument href={href} zoom={zoom} />
            </div>
            <footer>
              <a href={href} target="_blank" rel="noreferrer">Open PDF in new tab</a>
              <button type="button" aria-label="Zoom out" disabled={zoom <= 75} onClick={() => setZoom(zoom - 25)}>−</button>
              <output>{zoom}%</output>
              <button type="button" aria-label="Zoom in" disabled={zoom >= 250} onClick={() => setZoom(zoom + 25)}>+</button>
            </footer>
          </div>
        </dialog>,
        document.body
      )}
    </>
  );
}
