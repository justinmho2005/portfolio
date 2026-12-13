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
    const dots: { left: number; top: number; opacity: number; weight: number }[] = [];

    function draw(refresh = false) {
      if (!ctx) return;
      ctx.fillStyle = "currentColor";
      for (const dot of dots) {
        const { left, top, opacity } = dot;
        const distance = ((left - x) ** 2 + (top - y) ** 2) / (reach * reach);
        const weight = strength * Math.max(0, 1 - distance) ** 2;
        if (!refresh && weight === dot.weight) continue;
        dot.weight = weight;
        ctx.clearRect(left - 3, top - 3, 6, 6);
        ctx.globalAlpha = opacity * (.17 + .3 * weight);
        ctx.beginPath();
        ctx.arc(left, top, .85 + .65 * weight, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function resize() {
      const scale = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx?.setTransform(scale, 0, 0, scale, 0, 0);

      // Cache the elliptical fade so pointer updates only repaint affected dots.
      const radiusX = Math.min(width / 2, 510);
      const radiusY = Math.min(height / 2, 310);
      dots.length = 0;
      for (let i = (width % pitch) / 2; i < width; i += pitch) {
        for (let j = (height % pitch) / 2; j < height; j += pitch) {
          const radius = Math.hypot((i - width / 2) / radiusX, (j - height / 2) / radiusY);
          const t = Math.max(0, Math.min(1, (radius - .42) / .58));
          dots.push({ left: i, top: j, opacity: t * t * (3 - 2 * t), weight: 0 });
        }
      }
      draw(true);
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
    const theme = new MutationObserver(() => draw(true));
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
