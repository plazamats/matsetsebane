"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { BrainCircuit, Crosshair, Fingerprint } from "lucide-react";

const TELEMETRY = [
  "> parsing biometric signature…",
  "> identity confirmed: MATSETSEBANE MOJAPELO",
  "> scanning skill matrix… 6 languages indexed",
  "> creativity quotient: exceeding thresholds",
  "> threat level: extremely hireable",
  "> analysis complete ✓ | subject approved",
];

const DETECTIONS = [
  { label: "IDENTITY · MATCH 99.8%", style: "left-[16%] top-[10%] h-[26%] w-[46%]" },
  { label: "EXPRESSION · FOCUSED", style: "left-[52%] top-[30%] h-[22%] w-[36%]" },
  { label: "SIGNAL · STRONG", style: "left-[12%] top-[48%] h-[20%] w-[34%]" },
  { label: "ROLE · SOFTWARE DEV", style: "left-[34%] top-[64%] h-[24%] w-[52%]" },
];

/**
 * AI vision-analyzer treatment for the About portrait:
 * detection boxes, drifting crosshair, neural node links,
 * duotone processing veil and a live telemetry feed.
 */
export function VisionPortrait({ image }: { image: StaticImageData | string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(mx, [-0.5, 0.5], [-8, 8]);

  const [confidence, setConfidence] = useState(0);
  const [telemetryLine, setTelemetryLine] = useState(0);

  // Confidence meter ticks up when the portrait scrolls into view
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const run = (now: number) => {
      const t = Math.min((now - start) / 1600, 1);
      const eased = 1 - (1 - t) ** 3;
      setConfidence(eased * 99.8);
      if (t < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  // Cycling analysis log
  useEffect(() => {
    const iv = window.setInterval(() => {
      setTelemetryLine((i) => (i + 1) % TELEMETRY.length);
    }, 1900);
    return () => window.clearInterval(iv);
  }, []);

  return (
    <div
      ref={ref}
      className="vision-stage relative mx-auto w-full max-w-[440px]"
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div
        initial={{ opacity: 0, x: -50, rotateY: 14 }}
        whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <motion.div
          animate={{ y: [0, -10, 0], rotateY: [0, 2.5, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="neon-border"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-violet-200/25 shadow-glow-lg">
              {/* Base portrait */}
              <Image
                src={image}
                alt="Matsetsebane Mojapelo, neural scan analysis"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover object-top contrast-[1.06] saturate-[.85]"
              />

              {/* Processing layers */}
              <div className="vision-grid" />
              <div className="vision-duotone" />
              <div className="vision-beam" />

              {/* Neural node links */}
              <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 125" preserveAspectRatio="none">
                {[
                  "M18 28 L38 20 L60 26 L82 22",
                  "M22 62 L44 55 L70 60 L88 50",
                  "M30 96 L52 88 L74 94",
                ].map((d, i) => (
                  <motion.path
                    key={d}
                    d={d}
                    fill="none"
                    stroke="rgba(157,231,255,0.4)"
                    strokeWidth="0.35"
                    strokeDasharray="2 2.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.9 + i * 0.45, duration: 1.6, ease: "easeInOut" }}
                  />
                ))}
                {[
                  [18, 28], [38, 20], [60, 26], [82, 22],
                  [22, 62], [44, 55], [70, 60], [88, 50],
                  [30, 96], [52, 88], [74, 94],
                ].map(([x, y], i) => (
                  <motion.circle
                    key={`${x}-${y}`}
                    cx={x}
                    cy={y}
                    r="0.8"
                    fill="rgba(196,141,255,0.85)"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1 + (i % 4) * 0.18 + Math.floor(i / 4) * 0.4, type: "spring", stiffness: 300 }}
                  />
                ))}
              </svg>

              {/* Detection boxes with labels */}
              {DETECTIONS.map((det, i) => (
                <motion.div
                  key={det.label}
                  className={`vision-box rounded-sm ${det.style}`}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{
                    opacity: [0, 0, 1, 1, 1, 0.15, 1],
                    scale: [0.92, 0.92, 1, 1, 1, 1, 1],
                  }}
                  transition={{
                    delay: 1.4 + i * 0.7,
                    duration: 7,
                    times: [0, 0.08, 0.16, 0.5, 0.72, 0.78, 0.86],
                    repeat: Infinity,
                    repeatDelay: 1.2,
                  }}
                >
                  {/* Corner accents */}
                  <span aria-hidden className="absolute -left-px -top-px h-2 w-2 border-l-2 border-t-2 border-cyan-300" />
                  <span aria-hidden className="absolute -right-px -top-px h-2 w-2 border-r-2 border-t-2 border-cyan-300" />
                  <motion.span
                    className="absolute -top-5 left-0 whitespace-nowrap rounded-sm bg-cyan-300/90 px-1.5 py-0.5 font-mono text-[8px] font-semibold tracking-wider text-slate-950"
                    animate={{ opacity: [1, 1, 0.35, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.4 }}
                  >
                    {det.label}
                  </motion.span>
                </motion.div>
              ))}

              {/* Drifting crosshair */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute h-full w-full"
                animate={{ x: ["-14%", "10%", "-6%", "-14%"], y: ["-10%", "8%", "-2%", "-10%"] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="absolute left-1/2 top-1/2 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-200/25 to-transparent" />
                <div className="absolute left-1/2 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-violet-200/25 to-transparent" />
                <Crosshair size={18} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-cyan-200/60" />
              </motion.div>

              {/* Top chips */}
              <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-md border border-violet-300/30 bg-black/55 px-2 py-1 font-mono text-[10px] uppercase tracking-[.16em] text-violet-200 backdrop-blur-sm">
                <BrainCircuit size={11} />
                Neural Scan Active
              </div>
              <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-md border border-white/10 bg-black/55 px-2 py-1 font-mono text-[10px] text-emerald-300 backdrop-blur-sm">
                <Fingerprint size={11} />
                {confidence.toFixed(1)}%
              </div>

              {/* Bottom telemetry strip */}
              <div className="absolute inset-x-3 bottom-3 rounded-md border border-white/10 bg-black/60 px-3 py-2 font-mono text-[10px] backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <motion.span
                    key={telemetryLine}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="truncate text-cyan-100/85"
                  >
                    {TELEMETRY[telemetryLine]}
                  </motion.span>
                  <motion.span
                    aria-hidden
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="ml-2 inline-block h-3 w-1.5 shrink-0 bg-cyan-300"
                  />
                </div>
                {/* Confidence bar */}
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-violet-400"
                    initial={{ width: "0%" }}
                    whileInView={{ width: `${confidence}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </div>

            {/* HUD corner brackets */}
            <span aria-hidden className="absolute -left-2 -top-2 h-5 w-5 border-l-2 border-t-2 border-violet-300/70" />
            <span aria-hidden className="absolute -right-2 -top-2 h-5 w-5 border-r-2 border-t-2 border-violet-300/70" />
            <span aria-hidden className="absolute -bottom-2 -left-2 h-5 w-5 border-b-2 border-l-2 border-cyan-300/60" />
            <span aria-hidden className="absolute -bottom-2 -right-2 h-5 w-5 border-b-2 border-r-2 border-cyan-300/60" />
        </motion.div>
      </motion.div>

      {/* Caption */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="mt-6 text-center font-mono text-[11px] uppercase tracking-[.32em] text-violet-200/70"
      >
        Subject Analysis · Vision Engine
      </motion.p>
    </div>
  );
}
