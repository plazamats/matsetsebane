import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./sections/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        abyss: "#0b1220",
        graphite: "#111b2a",
        electric: "#4cc9ff",
        violet: "#a855f7",
        plasma: "#7dd3fc",
        "neon-cyan": "rgba(76, 201, 255, 0.6)",
        "neon-violet": "rgba(168, 85, 247, 0.5)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 80px rgba(76,201,255,.24)",
        "glow-lg": "0 0 120px rgba(76,201,255,.32), 0 0 60px rgba(168,85,247,.15)",
        violet: "0 0 70px rgba(168,85,247,.22)",
        "violet-lg": "0 0 120px rgba(168,85,247,.3)",
        "depth-sm": "0 12px 40px rgba(0,0,0,.4), 0 0 20px rgba(76,201,255,.06)",
        "depth-md": "0 24px 70px rgba(0,0,0,.5), 0 0 40px rgba(76,201,255,.08)",
        "depth-lg": "0 40px 100px rgba(0,0,0,.6), 0 0 80px rgba(76,201,255,.12)",
        "neon": "0 0 20px rgba(76,201,255,.3), 0 0 40px rgba(76,201,255,.15), inset 0 0 20px rgba(76,201,255,.05)",
        "neon-violet": "0 0 20px rgba(168,85,247,.3), 0 0 40px rgba(168,85,247,.15), inset 0 0 20px rgba(168,85,247,.05)",
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-reverse": "marquee-reverse 32s linear infinite",
        pulseGlow: "pulseGlow 3.6s ease-in-out infinite",
        float3d: "float3d 6s ease-in-out infinite",
        holoPulse: "holoPulse 3s ease-in-out infinite",
        depthReveal: "depthReveal 0.8s cubic-bezier(.23,1,.32,1) both",
        orbitSlow: "orbitSlow 20s linear infinite",
        scanline: "scanline 3s linear infinite",
        morphGlow: "morphGlow 4s ease-in-out infinite",
        warpIn: "warpIn 1.2s cubic-bezier(.23,1,.32,1) both",
        energyPulse: "energyPulse 2s ease-in-out infinite",
        prismaticShift: "prismaticShift 6s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "spin-slower": "spin 16s linear infinite",
        "spin-reverse": "spinReverse 12s linear infinite",
        breathe: "breathe 4s ease-in-out infinite",
        flicker: "flicker 0.15s ease-in-out infinite alternate",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        pulseGlow: {
          "0%,100%": { opacity: ".52" },
          "50%": { opacity: "1" },
        },
        float3d: {
          "0%, 100%": { transform: "translateY(0) translateZ(0) rotateX(0deg)" },
          "25%": { transform: "translateY(-12px) translateZ(8px) rotateX(2deg)" },
          "50%": { transform: "translateY(-6px) translateZ(4px) rotateX(-1deg)" },
          "75%": { transform: "translateY(-14px) translateZ(10px) rotateX(1deg)" },
        },
        holoPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(76,201,255,.15), inset 0 0 20px rgba(76,201,255,.03)" },
          "50%": { boxShadow: "0 0 50px rgba(76,201,255,.3), inset 0 0 30px rgba(76,201,255,.08)" },
        },
        depthReveal: {
          "0%": { opacity: "0", transform: "translateZ(-100px) rotateX(12deg) translateY(50px)" },
          "100%": { opacity: "1", transform: "translateZ(0) rotateX(0) translateY(0)" },
        },
        orbitSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        morphGlow: {
          "0%, 100%": { borderColor: "rgba(76,201,255,.2)", boxShadow: "0 0 30px rgba(76,201,255,.1)" },
          "33%": { borderColor: "rgba(168,85,247,.3)", boxShadow: "0 0 30px rgba(168,85,247,.15)" },
          "66%": { borderColor: "rgba(76,201,255,.3)", boxShadow: "0 0 40px rgba(76,201,255,.2)" },
        },
        warpIn: {
          "0%": { opacity: "0", transform: "translateZ(-200px) scale(0.6) rotateY(25deg)" },
          "100%": { opacity: "1", transform: "translateZ(0) scale(1) rotateY(0)" },
        },
        energyPulse: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
        prismaticShift: {
          "0%": { filter: "hue-rotate(0deg)" },
          "50%": { filter: "hue-rotate(30deg)" },
          "100%": { filter: "hue-rotate(0deg)" },
        },
        spinReverse: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(-360deg)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.7" },
          "50%": { transform: "scale(1.05)", opacity: "1" },
        },
        flicker: {
          "0%": { opacity: "1" },
          "100%": { opacity: "0.85" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
