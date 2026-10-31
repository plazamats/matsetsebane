"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const GLYPHS = "アイウエオカキクケコサシスセソタチツテトナニヌネノ01<>/{}$#;".split("");
const DURATION = 6500;

/**
 * Full-screen Matrix rain overlay.
 * Fired via `portfolio:matrix` events or the Konami code
 * (↑ ↑ ↓ ↓ ← → ← → B A). Respects reduced motion.
 */
export function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const fire = () => {
      if (reduced) return;
      setActive(true);
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setActive(false), DURATION);
    };

    // Konami detector
    const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    let buf: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      buf = [...buf, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-seq.length);
      if (buf.every((k, i) => k === seq[i])) fire();
    };

    window.addEventListener("portfolio:matrix", fire);
    window.addEventListener("keydown", onKey);
    return () => {
      if (hideTimer) clearTimeout(hideTimer);
      window.removeEventListener("portfolio:matrix", fire);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = window.innerWidth;
    let h = window.innerHeight;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const fontSize = 14;
    const cols = Math.ceil(w / fontSize);
    const drops: number[] = Array.from({ length: cols }, () => Math.random() * -60);
    let raf = 0;
    let acc = 0;
    let last = performance.now();

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      acc += now - last;
      last = now;
      if (acc < 50) return;
      acc = 0;

      ctx.fillStyle = "rgba(3, 8, 5, 0.16)";
      ctx.fillRect(0, 0, w, h);
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        ctx.fillStyle = Math.random() > 0.975 ? "#d7ffe8" : "#39ff88";
        ctx.fillText(glyph, x, y);
        if (y > h && Math.random() > 0.976) drops[i] = Math.random() * -30;
        drops[i]++;
      }
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.canvas
          ref={ref}
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed inset-0 z-[105]"
        />
      )}
    </AnimatePresence>
  );
}

export function enterMatrix() {
  window.dispatchEvent(new CustomEvent("portfolio:matrix"));
}
