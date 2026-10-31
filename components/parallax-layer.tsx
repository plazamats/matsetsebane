"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ParallaxLayer({
  children,
  speed = 0.5,
  className = "",
}: {
  children: ReactNode;
  speed?: number; // 0 = no parallax, 1 = full parallax, negative = inverse
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, speed * -100]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}

// Floating ambient orbs for background decoration
export function AmbientOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {/* Large cyan orb - top left */}
      <div className="absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.04] blur-[100px] animate-breathe" />
      {/* Violet orb - center right */}
      <div className="absolute -right-20 top-1/3 h-[400px] w-[400px] rounded-full bg-violet-500/[0.035] blur-[100px] animate-breathe" style={{ animationDelay: "2s" }} />
      {/* Small electric orb - bottom left */}
      <div className="absolute bottom-1/4 -left-16 h-[300px] w-[300px] rounded-full bg-blue-400/[0.03] blur-[80px] animate-breathe" style={{ animationDelay: "4s" }} />
      {/* Pink accent - bottom right */}
      <div className="absolute -bottom-20 -right-32 h-[450px] w-[450px] rounded-full bg-fuchsia-500/[0.025] blur-[120px] animate-breathe" style={{ animationDelay: "3s" }} />
    </div>
  );
}
