"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MatsetsebaneLogo } from "@/components/logo";

// ─── Canvas-based warp stars (single element, far cheaper than 60 motion.divs) ───
function WarpCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const STAR_COUNT = 80;

    const stars = Array.from({ length: STAR_COUNT }, () => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 30 + Math.random() * 60;
      return {
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
        vx: Math.cos(angle) * (3 + Math.random() * 5),
        vy: Math.sin(angle) * (3 + Math.random() * 5),
        alpha: Math.random(),
        size: 0.5 + Math.random() * 1.5,
        speed: 1 + Math.random() * 1.5,
      };
    });

    let raf: number;
    const start = performance.now();

    const tick = () => {
      const elapsed = (performance.now() - start) / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of stars) {
        s.x += s.vx * s.speed;
        s.y += s.vy * s.speed;
        s.speed *= 1.012; // acceleration
        const alpha = Math.min(s.alpha, Math.max(0, 1 - elapsed / 2.5));
        const length = s.speed * 4;

        ctx.beginPath();
        ctx.moveTo(s.x - s.vx * length * 0.5, s.y - s.vy * length * 0.5);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = `rgba(200,240,255,${alpha * 0.8})`;
        ctx.lineWidth = s.size;
        ctx.stroke();
      }

      if (elapsed < 1.2) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden
    />
  );
}

// A soft focus aperture gives the first frame a single, deliberate gesture.
function FocusAperture() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[0, 80, 160].map((delay) => (
        <motion.div
          key={delay}
          className="absolute rounded-full border border-cyan-400/40"
          initial={{ width: 0, height: 0, opacity: 0.8 }}
          animate={{ width: "120vw", height: "120vw", opacity: 0 }}
          transition={{ delay: 0.08 + delay / 1000, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}

export function CinematicLoader() {
  const [visible, setVisible] = useState(true);

  // Dismiss after 2 s minimum; auto-dismiss at 3 s maximum.
  // If window already loaded, dismiss at 2 s.
  const dismiss = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    const MIN_MS = 800;
    const MAX_MS = 1200;

    const minTimer = window.setTimeout(() => {
      // If the page is already loaded, dismiss immediately after min time
      if (document.readyState === "complete") {
        dismiss();
      } else {
        // Otherwise wait for load but cap at MAX_MS
        window.addEventListener("load", dismiss, { once: true });
      }
    }, MIN_MS);

    // Hard cap: always dismiss by MAX_MS
    const maxTimer = window.setTimeout(dismiss, MAX_MS);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener("load", dismiss);
    };
  }, [dismiss]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black overflow-hidden"
        >
          {/* Radial gradient backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(76,201,255,.18),transparent_32%),radial-gradient(circle_at_50%_62%,rgba(168,85,247,.16),transparent_30%)]" />

          {/* Single canvas warp (replaces 60 motion.divs) */}
          <WarpCanvas />

          {/* Focus aperture */}
          <FocusAperture />

          {/* Main content */}
          <div className="relative flex w-full max-w-xl flex-col items-center px-6 text-center">
            {/* Portfolio mark, revealed through a soft focus aperture */}
            <motion.div
              initial={{ opacity: 0, scale: 0.86, clipPath: "inset(48% 0 48% 0 round 999px)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0 0% 0 round 12px)" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 rounded-lg border border-cyan-200/20 bg-white/[.04] p-6 shadow-glow"
            >
              {/* CSS animation avoids a Framer Motion filter loop */}
              <div className="loader-logo-glow">
                <MatsetsebaneLogo className="h-24 w-24" />
              </div>
            </motion.div>

            {/* Name comes into focus */}
            <motion.p
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "100%", opacity: 1 }}
              transition={{ duration: 1.25, delay: 0.55, ease: "easeInOut" }}
              className="overflow-hidden whitespace-nowrap font-mono text-sm uppercase tracking-[.38em] text-cyan-50 sm:text-base glitch-text"
              data-text="MATSETSEBANE MOJAPELO"
            >
              MATSETSEBANE MOJAPELO
            </motion.p>

            {/* Progress bar */}
            <div className="mt-7 h-1 w-full overflow-hidden rounded-full bg-white/10 relative">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-300 via-white to-violet-400"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              />
              <motion.div
                className="absolute top-0 h-full w-3 bg-white/60 blur-sm rounded-full"
                initial={{ left: "-10%" }}
                animate={{ left: "100%" }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              />
            </div>

            {/* A quiet invitation */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75, duration: 0.45 }}
              className="mt-4 font-mono text-[10px] uppercase tracking-[.22em] text-slate-500"
            >
              A little room to explore
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
