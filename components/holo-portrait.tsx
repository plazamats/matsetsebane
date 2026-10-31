"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

/**
 * Sci-fi hologram treatment for the hero portrait:
 * levitation, hologram flicker, RGB glitch bursts,
 * a sweeping scan beam, orbiting rings and HUD chrome.
 */
export function HoloPortrait({
  image,
  label = "MATSETSEBANE MOJAPELO",
}: {
  image: StaticImageData | string;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(mx, [-0.5, 0.5], [-9, 9]);

  const url = typeof image === "string" ? image : image.src;

  return (
    <div
      className="holo-stage relative mx-auto w-full max-w-[400px]"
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
      {/* Outer orbit ring with satellite */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[118%] -translate-x-1/2 -translate-y-1/2 animate-spin-slower rounded-full border border-dashed border-cyan-300/20"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(76,201,255,0.9)]" />
      </motion.div>

      {/* Inner counter-orbit */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[104%] -translate-x-1/2 -translate-y-1/2 animate-spin-reverse rounded-full border border-violet-300/15"
        style={{ animationDirection: "reverse" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 1 }}
      >
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-violet-300 shadow-[0_0_10px_rgba(168,85,247,0.9)]" />
      </motion.div>

      {/* Levitating card */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60, clipPath: "inset(100% 0 0 0)" }}
        animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1], delay: 0.25 }}
        whileHover={{ scale: 1.02 }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative z-10"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="neon-border relative">
            <div className="holo-card relative aspect-[4/5] overflow-hidden rounded-xl border border-cyan-200/25 shadow-glow-lg">
              {/* Base portrait materialises on load */}
              <motion.div
                className="absolute inset-0 flex flex-col"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.9 }}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={image}
                    alt={`${label}, outdoor portrait`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 90vw, 30vw"
                    priority
                  />
                </div>
              </motion.div>

              {/* Cyan / magenta glitch ghosts */}
              <div className="holo-ghost holo-ghost-cyan" style={{ backgroundImage: `url(${url})` }} />
              <div className="holo-ghost holo-ghost-magenta" style={{ backgroundImage: `url(${url})` }} />

              {/* CRT scanlines + hologram flicker veil */}
              <div className="holo-lines" />
              <div className="holo-flicker absolute inset-0 bg-gradient-to-b from-cyan-200/[.07] via-transparent to-cyan-500/[.12]" />

              {/* Sweeping scan beam */}
              <div className="holo-beam" />

              {/* Bottom fade into HUD strip */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030509]/90 to-transparent" />

              {/* Bottom HUD strip */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-end rounded-md border border-white/10 bg-black/55 px-3 py-2 font-mono text-[10px] uppercase tracking-[.16em] backdrop-blur-md">
                <span className="flex items-center gap-1.5 text-emerald-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Online
                </span>
              </div>
            </div>

            {/* HUD corner brackets (outside the card) */}
            <span aria-hidden className="absolute -left-2 -top-2 h-5 w-5 border-l-2 border-t-2 border-cyan-300/70" />
            <span aria-hidden className="absolute -right-2 -top-2 h-5 w-5 border-r-2 border-t-2 border-cyan-300/70" />
            <span aria-hidden className="absolute -bottom-2 -left-2 h-5 w-5 border-b-2 border-l-2 border-violet-300/60" />
            <span aria-hidden className="absolute -bottom-2 -right-2 h-5 w-5 border-b-2 border-r-2 border-violet-300/60" />
          </div>
        </motion.div>
      </motion.div>

      {/* Caption */}
      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.6em" }}
        animate={{ opacity: 1, letterSpacing: "0.32em" }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-6 text-center font-mono text-[11px] uppercase text-cyan-200/70"
      >
        {label}
      </motion.p>
    </div>
  );
}
