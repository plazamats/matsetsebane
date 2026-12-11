"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Pause, Play, Sparkles } from "lucide-react";
import { MatsetsebaneLogo } from "@/components/logo";

const TOTAL_MS = 5600;

const CHAPTERS = [
  { id: 0, label: "01 Signal", startMs: 0, endMs: 1350 },
  { id: 1, label: "02 Identity", startMs: 1350, endMs: 2750 },
  { id: 2, label: "03 Reel", startMs: 2750, endMs: 4350 },
  { id: 3, label: "04 Enter", startMs: 4350, endMs: TOTAL_MS },
] as const;

const SHOWREEL_PILLARS = [
  { index: "01", area: "MOBILE", stack: "Flutter · The Guild · Mzansi Matrix" },
  { index: "02", area: "SYSTEMS", stack: "Java 21 · Spring Boot · ShopSphere" },
  { index: "03", area: "REALTIME", stack: "WebRTC · Socket.IO · Firebase" },
];

export function replayIntro() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("portfolio:replay-intro"));
  }
}

function formatTimecode(ms: number) {
  const clamped = Math.max(0, Math.min(ms, TOTAL_MS));
  const totalSec = Math.floor(clamped / 1000);
  const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const secs = String(totalSec % 60).padStart(2, "0");
  const frames = String(Math.floor(((clamped % 1000) / 1000) * 30)).padStart(2, "0");
  return `${mins}:${secs}:${frames}`;
}

type TunnelStar = {
  x: number;
  y: number;
  z: number;
  pz: number;
  hue: "cyan" | "violet" | "white";
};

function ReelCanvas({
  elapsedRef,
  pausedRef,
  sceneIndex,
}: {
  elapsedRef: React.MutableRefObject<number>;
  pausedRef: React.MutableRefObject<boolean>;
  sceneIndex: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef(sceneIndex);
  sceneRef.current = sceneIndex;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const COUNT = w < 768 ? 85 : 150;
    const spread = 900;
    const makeStar = (): TunnelStar => {
      const z = 120 + Math.random() * 900;
      const roll = Math.random();
      return {
        x: (Math.random() - 0.5) * spread * 2,
        y: (Math.random() - 0.5) * spread * 1.4,
        z,
        pz: z,
        hue: roll < 0.52 ? "cyan" : roll < 0.78 ? "violet" : "white",
      };
    };
    const stars: TunnelStar[] = Array.from({ length: COUNT }, makeStar);

    let raf = 0;
    let last = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const cx = w / 2;
      const cy = h / 2;
      const progress = Math.min(1, elapsedRef.current / TOTAL_MS);
      const speed =
        sceneRef.current === 3
          ? 760
          : sceneRef.current === 2
            ? 430
            : sceneRef.current === 1
              ? 300
              : 220;

      ctx.clearRect(0, 0, w, h);

      // Subtle perspective grid horizon glow
      const glowRadius = Math.max(w, h) * (0.42 + progress * 0.14);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowRadius);
      if (sceneRef.current === 2) {
        grad.addColorStop(0, "rgba(167, 139, 250, 0.16)");
        grad.addColorStop(0.45, "rgba(103, 232, 249, 0.09)");
      } else {
        grad.addColorStop(0, "rgba(103, 232, 249, 0.16)");
        grad.addColorStop(0.5, "rgba(167, 139, 250, 0.08)");
      }
      grad.addColorStop(1, "rgba(3, 5, 9, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // 3D star-tunnel streaks
      for (const s of stars) {
        if (!pausedRef.current && !reduced) {
          s.pz = s.z;
          s.z -= speed * dt;
          if (s.z < 12) {
            Object.assign(s, makeStar(), { z: 960, pz: 960 });
          }
        }

        const fov = 340;
        const sx = cx + (s.x / s.z) * fov;
        const sy = cy + (s.y / s.z) * fov;
        const px = cx + (s.x / s.pz) * fov;
        const py = cy + (s.y / s.pz) * fov;

        if (sx < -60 || sx > w + 60 || sy < -60 || sy > h + 60) continue;

        const depthAlpha = Math.max(0.15, Math.min(0.95, 1 - s.z / 980));
        const strokeColor =
          s.hue === "cyan"
            ? `rgba(103, 232, 249, ${depthAlpha})`
            : s.hue === "violet"
              ? `rgba(167, 139, 250, ${depthAlpha})`
              : `rgba(241, 245, 249, ${depthAlpha})`;

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = Math.max(0.8, (1 - s.z / 980) * 2.2);
        ctx.stroke();
      }

      if (!reduced) {
        raf = requestAnimationFrame(drawFrame);
      }
    };

    if (reduced) {
      drawFrame(performance.now());
    } else {
      raf = requestAnimationFrame(drawFrame);
    }

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [elapsedRef, pausedRef]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
  );
}

export function CinematicLoader({
  onVisibilityChange,
}: {
  onVisibilityChange?: (active: boolean) => void;
}) {
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);

  const elapsedRef = useRef(0);
  const pausedRef = useRef(false);
  const warpFiredRef = useRef(false);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  pausedRef.current = paused;

  useEffect(() => {
    onVisibilityChange?.(visible);
  }, [visible, onVisibilityChange]);

  // Respect prefers-reduced-motion on automatic page entry (user can still replay manually).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
    }
  }, []);

  const dismiss = useCallback((triggerWarp = true) => {
    if (triggerWarp && !warpFiredRef.current) {
      warpFiredRef.current = true;
      window.dispatchEvent(new CustomEvent("portfolio:warp"));
    }
    setVisible(false);
    const prev = previousFocusRef.current;
    previousFocusRef.current = null;
    if (prev && prev.isConnected && prev !== document.body) {
      window.requestAnimationFrame(() => prev.focus());
    }
  }, []);

  // Listen for manual replay requests from Hero or Command Palette.
  useEffect(() => {
    const handleReplay = () => {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      elapsedRef.current = 0;
      warpFiredRef.current = false;
      setElapsedMs(0);
      setPaused(false);
      setVisible(true);
    };
    window.addEventListener("portfolio:replay-intro", handleReplay);
    return () => window.removeEventListener("portfolio:replay-intro", handleReplay);
  }, []);

  // Main storyboard clock driven by requestAnimationFrame so pause/seek stay exact.
  useEffect(() => {
    if (!visible) return;

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;

      if (!pausedRef.current) {
        elapsedRef.current = Math.min(TOTAL_MS, elapsedRef.current + dt);
        setElapsedMs(elapsedRef.current);

        if (elapsedRef.current >= 5150 && !warpFiredRef.current) {
          warpFiredRef.current = true;
          window.dispatchEvent(new CustomEvent("portfolio:warp"));
        }

        if (elapsedRef.current >= TOTAL_MS) {
          dismiss(true);
          return;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, dismiss]);

  // Keyboard shortcuts while the intro reel is active.
  useEffect(() => {
    if (!visible) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        dismiss(true);
      } else if (e.key === " " && document.activeElement?.tagName !== "BUTTON") {
        e.preventDefault();
        setPaused((prev) => !prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, dismiss]);

  // Move focus into the intro controls when shown.
  useEffect(() => {
    if (!visible) return;
    const id = window.setTimeout(() => skipBtnRef.current?.focus(), 60);
    return () => window.clearTimeout(id);
  }, [visible]);

  const sceneIndex =
    elapsedMs < CHAPTERS[0].endMs
      ? 0
      : elapsedMs < CHAPTERS[1].endMs
        ? 1
        : elapsedMs < CHAPTERS[2].endMs
          ? 2
          : 3;

  const progress = Math.min(1, elapsedMs / TOTAL_MS);

  const seekTo = (ms: number) => {
    const clamped = Math.max(0, Math.min(ms, TOTAL_MS - 100));
    elapsedRef.current = clamped;
    setElapsedMs(clamped);
    if (clamped < 5150) {
      warpFiredRef.current = false;
    }
  };

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekTo(ratio * TOTAL_MS);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio intro reel"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] flex flex-col justify-between overflow-hidden bg-[#030509] text-white"
        >
          {/* 3D particle-tunnel & aurora backdrop */}
          <ReelCanvas elapsedRef={elapsedRef} pausedRef={pausedRef} sceneIndex={sceneIndex} />

          {/* Subtle scan beam */}
          <div aria-hidden="true" className="intro-scan-beam pointer-events-none absolute inset-x-0 h-28" />

          {/* Top widescreen cinema letterbox bar */}
          <motion.header
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex h-16 items-center justify-between border-b border-white/10 bg-[#030509]/90 px-4 backdrop-blur-md sm:px-8"
          >
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.2em] text-slate-300">
              <span
                className={`intro-rec-dot inline-block h-2 w-2 rounded-full ${paused ? "opacity-40" : ""}`}
                style={{ backgroundColor: paused ? "#94a3b8" : "#67e8f9" }}
                aria-hidden="true"
              />
              <span className="hidden sm:inline text-white/80">Intro Reel</span>
              <span className="text-white/25 hidden sm:inline">/</span>
              <span className="tabular-nums text-cyan-200">
                {formatTimecode(elapsedMs)} <span className="text-white/35">/ {formatTimecode(TOTAL_MS)}</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex min-h-10 items-center gap-2 rounded-md border border-white/15 bg-white/[.04] px-3.5 text-xs font-medium text-white/90 transition hover:border-white/35 hover:bg-white/[.1]"
              >
                {paused ? <Play size={14} /> : <Pause size={14} />}
                <span>{paused ? "Play" : "Pause"}</span>
              </button>

              <button
                ref={skipBtnRef}
                type="button"
                onClick={() => dismiss(true)}
                className="inline-flex min-h-10 items-center gap-2 rounded-md px-4 text-xs font-semibold text-slate-950 transition hover:opacity-90"
                style={{ backgroundColor: "#67e8f9" }}
              >
                <span>Skip intro</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </motion.header>

          {/* Center cinema stage */}
          <div className="relative z-10 flex flex-1 items-center justify-center px-6 py-8">
            {/* Subtle corner viewfinders */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-6 sm:inset-10">
              <span className="absolute left-0 top-0 h-5 w-5 border-l border-t border-cyan-200/35" />
              <span className="absolute right-0 top-0 h-5 w-5 border-r border-t border-cyan-200/35" />
              <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-violet-300/35" />
              <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-violet-300/35" />
            </div>

            <AnimatePresence mode="wait">
              {sceneIndex === 0 && (
                <motion.div
                  key="scene-0"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.08 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative flex h-36 w-36 items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="intro-reel-ring absolute inset-0 rounded-full border border-dashed border-cyan-300/40"
                    />
                    <div
                      aria-hidden="true"
                      className="intro-reel-ring-reverse absolute inset-3 rounded-full border border-violet-400/30"
                    />
                    <div className="rounded-xl border border-white/15 bg-white/[.04] p-5 shadow-glow">
                      <MatsetsebaneLogo className="h-16 w-16" />
                    </div>
                  </div>
                  <p className="mt-7 font-mono text-xs uppercase tracking-[.32em] text-cyan-200">
                    Cape Town · South Africa
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[.22em] text-slate-400">
                    Initializing developer showreel
                  </p>
                </motion.div>
              )}

              {sceneIndex === 1 && (
                <motion.div
                  key="scene-1"
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 1.04 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-3xl text-center"
                >
                  <p className="font-mono text-xs uppercase tracking-[.3em] text-cyan-200">
                    Software Developer · CPUT
                  </p>
                  <h2 className="mt-4 text-4xl font-semibold leading-[0.96] tracking-[-.05em] text-white sm:text-6xl md:text-7xl">
                    Matsetsebane <span className="aurora-text block sm:inline">Mojapelo</span>
                  </h2>
                  <p className="mx-auto mt-5 max-w-xl text-base text-slate-300 sm:text-lg">
                    Building useful software for people — across mobile apps, enterprise systems, and realtime cloud platforms.
                  </p>
                </motion.div>
              )}

              {sceneIndex === 2 && (
                <motion.div
                  key="scene-2"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-3xl"
                >
                  <p className="text-center font-mono text-xs uppercase tracking-[.3em] text-violet-200">
                    03 // Selected Craft
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {SHOWREEL_PILLARS.map((item, i) => (
                      <motion.div
                        key={item.index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.12, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="rounded-xl border border-white/15 bg-white/[.04] p-5 backdrop-blur-md"
                      >
                        <p className="font-mono text-[10px] tracking-[.24em] text-cyan-200">
                          {item.index} // FOCUS
                        </p>
                        <p className="mt-2 text-lg font-semibold tracking-tight text-white">
                          {item.area}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {item.stack}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {sceneIndex === 3 && (
                <motion.div
                  key="scene-3"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.08 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center"
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.05] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[.24em] text-cyan-200">
                    <Sparkles size={13} />
                    Mobile · Full stack · Backend
                  </div>
                  <h2 className="mt-5 text-4xl font-semibold tracking-[-.05em] text-white sm:text-6xl">
                    Entering <span className="aurora-text">Portfolio</span>
                  </h2>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom widescreen cinema bar + interactive chapter timeline */}
          <motion.footer
            exit={{ y: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 border-t border-white/10 bg-[#030509]/90 px-4 py-3 backdrop-blur-md sm:px-8"
          >
            <div className="mx-auto max-w-5xl">
              {/* Clickable video progress scrubber */}
              <div
                onClick={handleTrackClick}
                role="presentation"
                className="group relative h-2 w-full cursor-pointer overflow-hidden rounded-full bg-white/10"
              >
                <div
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#67e8f9] via-white to-[#a78bfa]"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>

              {/* Chapter markers */}
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {CHAPTERS.map((ch) => {
                    const active = sceneIndex === ch.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => seekTo(ch.startMs)}
                        className={`min-h-8 rounded px-2.5 font-mono text-[10px] uppercase tracking-[.16em] transition ${
                          active
                            ? "border border-white/25 bg-white/10 text-white"
                            : "text-slate-400 hover:bg-white/[.05] hover:text-slate-200"
                        }`}
                      >
                        {ch.label}
                      </button>
                    );
                  })}
                </div>
                <span className="hidden font-mono text-[10px] uppercase tracking-[.18em] text-slate-400 sm:inline">
                  Space: {paused ? "Play" : "Pause"} · Esc: Skip
                </span>
              </div>
            </div>
          </motion.footer>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
