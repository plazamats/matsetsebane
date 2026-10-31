"use client";

import * as React from "react";
import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
import { motion, useMotionTemplate, useMotionValue, useTransform } from "framer-motion";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 6 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.04, y: -2 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.06] px-3 py-1 text-xs font-medium uppercase tracking-[.18em] text-cyan-100 shadow-glow backdrop-blur-xl holo-shimmer",
        className,
      )}
      {...(props as any)}
    />
  );
}

export function Button({
  className,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "glass" }) {
  return (
    <motion.button
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={cn(
        "magnetic inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
        variant === "primary" && "bg-white text-slate-950 shadow-[0_18px_60px_rgba(255,255,255,.18)] hover:bg-cyan-100",
        variant === "ghost" && "border border-white/10 bg-transparent text-white hover:border-cyan-300/40 hover:bg-cyan-300/10 neon-border",
        variant === "glass" && "glass text-white hover:border-cyan-300/40 holo-shimmer",
        className,
      )}
      {...(props as any)}
    />
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("mb-10 max-w-3xl", align === "center" && "mx-auto text-center")} style={{ perspective: "800px" }}>
      <Badge>{eyebrow}</Badge>
      <motion.h2
        className="mt-5 text-3xl font-semibold tracking-normal text-white sm:text-5xl"
        initial={{ opacity: 0, y: 20, rotateX: -10 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {title}
      </motion.h2>
      {text ? (
        <motion.p
          className="mt-4 text-base leading-7 text-slate-300 sm:text-lg"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {text}
        </motion.p>
      ) : null}
    </div>
  );
}

export function HolographicFrame({
  label,
  className,
  imageSrc,
}: {
  label: string;
  className?: string;
  imageSrc?: StaticImageData | string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const mxPercent = useTransform(mx, (value) => `${value * 100}%`);
  const myPercent = useTransform(my, (value) => `${value * 100}%`);
  const inverseMxPercent = useTransform(mx, (value) => `${(1 - value) * 100}%`);
  const inverseMyPercent = useTransform(my, (value) => `${(1 - value) * 100}%`);
  const rotateX = useTransform(my, [0, 1], [5, -5]);
  const rotateY = useTransform(mx, [0, 1], [-5, 5]);
  const background = useMotionTemplate`radial-gradient(circle at ${mxPercent} ${myPercent}, rgba(76,201,255,.3) 0%, transparent 38%), radial-gradient(circle at ${inverseMxPercent} ${inverseMyPercent}, rgba(168,85,247,.2) 0%, transparent 35%)`;

  const handleMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      className={cn(
        "group relative min-h-[360px] overflow-hidden rounded-lg border border-cyan-200/15 bg-slate-950/60 p-3 shadow-glow-lg backdrop-blur-xl holo-shimmer",
        className,
      )}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "600px",
      }}
    >
      {/* Dynamic gradient follows mouse */}
      <div
        className="absolute inset-0 opacity-80 transition duration-500 group-hover:opacity-100"
        style={{ backgroundImage: background as any }}
      />

      {/* Corner decorators */}
      <div className="absolute inset-x-8 top-8 h-px bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent" />
      <div className="absolute inset-x-8 bottom-8 h-px bg-gradient-to-r from-transparent via-violet-200/50 to-transparent" />
      <div className="absolute inset-y-8 left-8 w-px bg-gradient-to-b from-transparent via-cyan-200/40 to-transparent" />
      <div className="absolute inset-y-8 right-8 w-px bg-gradient-to-b from-transparent via-violet-200/30 to-transparent" />

      {/* Corner brackets */}
      {[
        "top-6 left-6 border-t border-l",
        "top-6 right-6 border-t border-r",
        "bottom-6 left-6 border-b border-l",
        "bottom-6 right-6 border-b border-r",
      ].map((classes, i) => (
        <div key={i} className={`absolute h-5 w-5 ${classes} border-cyan-400/50`} />
      ))}

      <div className="relative flex h-full min-h-[336px] items-center justify-center overflow-hidden rounded-md border border-white/10 bg-black/30" style={{ transform: "translateZ(20px)" }}>
        <div className="absolute inset-5 rounded-md border border-dashed border-cyan-200/18" />
        {imageSrc ? (
          <div className="absolute inset-0">
            <Image
              src={imageSrc}
              alt={label}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover opacity-85"
              priority={false}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,rgba(3,5,9,.35)_100%)]" />
          </div>
        ) : null}
        {!imageSrc ? (
          <div className="relative text-center">
            <motion.div
              className="mx-auto mb-4 h-20 w-20 rounded-md border border-cyan-200/25 bg-white/[.04] shadow-glow"
              animate={{
                boxShadow: [
                  "0 0 10px rgba(76,201,255,0.1)",
                  "0 0 30px rgba(76,201,255,0.3)",
                  "0 0 10px rgba(76,201,255,0.1)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <p className="font-mono text-xs uppercase tracking-[.32em] text-cyan-100/80">{label}</p>
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}
