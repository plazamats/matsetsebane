"use client";

import { useEffect, useRef } from "react";

type Star = { angle: number; dist: number; speed: number; size: number; tw: number };
type Shoot = { active: boolean; x: number; y: number; vx: number; vy: number; life: number };

/**
 * Full-viewport parallax starfield.
 * - Gentle radial drift with twinkle
 * - Occasional shooting stars
 * - Listens for `portfolio:warp` events → stars stretch into hyperspace streaks
 * - Pauses when tab hidden, static frame under prefers-reduced-motion
 */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = window.innerWidth;
    let h = window.innerHeight;
    let raf = 0;
    let running = true;
    let last = performance.now();
    let warp = 0;
    let warpTarget = 0;
    let warpTimer: ReturnType<typeof setTimeout> | undefined;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (): Star => ({
      angle: Math.random() * Math.PI * 2,
      dist: 20 + Math.random() * (Math.min(w, h) / 2),
      speed: 4 + Math.random() * 10,
      size: 0.4 + Math.random() * 1.4,
      tw: Math.random() * Math.PI * 2,
    });

    resize();
    const STAR_COUNT = window.innerWidth < 768 ? 90 : 170;
    const stars: Star[] = Array.from({ length: STAR_COUNT }, spawn);
    const shoot: Shoot = { active: false, x: 0, y: 0, vx: 0, vy: 0, life: 0 };
    let nextShoot = performance.now() + 3500;

    const onWarp = () => {
      warpTarget = 1;
      if (warpTimer) clearTimeout(warpTimer);
      warpTimer = setTimeout(() => {
        warpTarget = 0;
      }, 1600);
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      warp += (warpTarget - warp) * Math.min(1, dt * 3);

      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.hypot(cx, cy) + 40;

      for (const s of stars) {
        s.dist += s.speed * dt * (1 + warp * 60);
        s.tw += dt * 2;
        if (s.dist > maxR) {
          Object.assign(s, spawn(), { dist: 10 + Math.random() * 40 });
        }
        const x = cx + Math.cos(s.angle) * s.dist;
        const y = cy + Math.sin(s.angle) * s.dist * 0.72;
        const alpha = 0.35 + 0.65 * Math.abs(Math.sin(s.tw)) * Math.min(1, s.dist / 140);

        if (warp > 0.02) {
          const tail = Math.min(90, warp * s.speed * 22);
          const x2 = cx + Math.cos(s.angle) * (s.dist - tail);
          const y2 = cy + Math.sin(s.angle) * (s.dist - tail) * 0.72;
          const grad = ctx.createLinearGradient(x, y, x2, y2);
          grad.addColorStop(0, `rgba(190,235,255,${alpha})`);
          grad.addColorStop(1, "rgba(120,180,255,0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = s.size;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(200,230,255,${alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!shoot.active && now > nextShoot) {
        shoot.active = true;
        shoot.x = Math.random() * w * 0.7 + w * 0.15;
        shoot.y = Math.random() * h * 0.3 + 20;
        const ang = Math.PI * (0.15 + Math.random() * 0.2);
        const sp = 700 + Math.random() * 400;
        shoot.vx = Math.cos(ang) * sp;
        shoot.vy = Math.sin(ang) * sp;
        shoot.life = 0.9;
      }
      if (shoot.active) {
        shoot.life -= dt;
        shoot.x += shoot.vx * dt;
        shoot.y += shoot.vy * dt;
        if (shoot.life <= 0) {
          shoot.active = false;
          nextShoot = now + 4000 + Math.random() * 6000;
        } else {
          const t = shoot.life / 0.9;
          const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 0.12, shoot.y - shoot.vy * 0.12);
          g.addColorStop(0, `rgba(255,255,255,${0.9 * t})`);
          g.addColorStop(1, "rgba(140,200,255,0)");
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shoot.x, shoot.y);
          ctx.lineTo(shoot.x - shoot.vx * 0.12, shoot.y - shoot.vy * 0.12);
          ctx.stroke();
        }
      }

      if (running) raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      running = !document.hidden;
      last = performance.now();
      if (running && !reduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
      }
    };

    window.addEventListener("portfolio:warp", onWarp as EventListener);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    if (reduced) {
      frame(performance.now());
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      if (warpTimer) clearTimeout(warpTimer);
      window.removeEventListener("portfolio:warp", onWarp as EventListener);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[-1] opacity-70"
    />
  );
}
