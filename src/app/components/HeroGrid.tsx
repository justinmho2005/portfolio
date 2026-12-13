"use client";

import { useEffect, useRef } from "react";
import styles from "./HomeHero.module.css";

const pitch = 26;
const reach = 150;

export default function HeroGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.parentElement!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motion = matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let width = 0, height = 0, frame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let strength = 0, active = false;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "currentColor";
      for (let i = (width % pitch) / 2; i < width; i += pitch) {
        for (let j = (height % pitch) / 2; j < height; j += pitch) {
          const distance = ((i - x) ** 2 + (j - y) ** 2) / (reach * reach);
          const weight = strength * Math.max(0, 1 - distance) ** 2;
          ctx.globalAlpha = .17 + .2 * weight;
          ctx.beginPath();
          ctx.arc(i, j, .85 + .65 * weight, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function resize() {
      const scale = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx?.setTransform(scale, 0, 0, scale, 0, 0);
      draw();
    }

    function tick() {
      frame = 0;
      const target = active ? 1 : 0;
      x += (targetX - x) * .22;
      y += (targetY - y) * .22;
      strength += (target - strength) * .18;
      if (Math.abs(target - strength) > .01 || (active && Math.hypot(targetX - x, targetY - y) > .5)) {
        frame = requestAnimationFrame(tick);
      } else {
        strength = target;
      }
      draw();
    }

    function move(event: PointerEvent) {
      if (!motion.matches || event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      targetX = event.clientX - bounds.left;
      targetY = event.clientY - bounds.top;
      if (!strength) {
        x = targetX;
        y = targetY;
      }
      active = true;
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function leave() {
      active = false;
      if (!motion.matches) strength = 0;
      if (!frame && strength) frame = requestAnimationFrame(tick);
      if (!strength) draw();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const theme = new MutationObserver(draw);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    motion.addEventListener("change", leave);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      theme.disconnect();
      motion.removeEventListener("change", leave);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} className={styles.grid} aria-hidden="true" />;
}
