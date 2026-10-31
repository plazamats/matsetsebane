"use client";

import { useEffect, useRef, useState } from "react";

interface Particle {
  x: number;
  y: number;
  life: number;
  vx: number;
  vy: number;
  hue: number;
  size: number;
}

export function CursorGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const particles = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const lastSpawnTime = useRef(0);
  const [isDesktop, setIsDesktop] = useState(false);

  // Two layers instead of three to reduce GPU overdraw
  const layers = useRef([
    { size: 220, lag: 0.07, color: "rgba(76,201,255,0.08)" },
    { size: 100, lag: 0.18, color: "rgba(168,85,247,0.10)" },
  ]);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const layerPos = useRef(layers.current.map(() => ({ x: 0, y: 0 })));

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      // Throttle particle spawn to one per ~16ms (≤60/s)
      const now = performance.now();
      if (now - lastSpawnTime.current < 16) return;
      lastSpawnTime.current = now;

      particles.current.push({
        x: e.clientX + (Math.random() - 0.5) * 10,
        y: e.clientY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5 - 0.5,
        life: 1,
        hue: Math.random() > 0.5 ? 196 : 272,
        size: Math.random() * 3 + 1.5,
      });

      if (particles.current.length > 80) {
        particles.current.splice(0, particles.current.length - 80);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isDesktop]);

  useEffect(() => {
    if (!isDesktop) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.current = particles.current.filter((p) => p.life > 0);
      for (const p of particles.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.04;
        const radius = Math.max(0, p.size * p.life);
        if (radius <= 0) continue;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},90%,70%,${Math.max(0, p.life) * 0.6})`;
        ctx.fill();
      }

      // Use transform: translate3d() instead of left/top for GPU compositing
      layers.current.forEach((layer, i) => {
        layerPos.current[i].x += (target.current.x - layerPos.current[i].x) * layer.lag;
        layerPos.current[i].y += (target.current.y - layerPos.current[i].y) * layer.lag;
        const el = layerRefs.current[i];
        if (el) {
          // translate3d triggers GPU compositing, no layout recalc
          el.style.transform = `translate3d(${layerPos.current[i].x - layer.size / 2}px, ${layerPos.current[i].y - layer.size / 2}px, 0)`;
        }
      });

      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [isDesktop]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[49] hidden lg:block"
        aria-hidden
      />

      {layers.current.map((layer, i) => (
        <div
          key={i}
          ref={(el) => { layerRefs.current[i] = el; }}
          aria-hidden
          className="pointer-events-none fixed top-0 left-0 z-[48] rounded-full hidden lg:block"
          style={{
            width: layer.size,
            height: layer.size,
            background: `radial-gradient(circle, ${layer.color} 0%, transparent 70%)`,
            filter: "blur(16px)",
            willChange: "transform",  // promote to compositor layer
          }}
        />
      ))}
    </>
  );
}
