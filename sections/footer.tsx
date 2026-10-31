"use client";

import { motion } from "framer-motion";
import { Heart, ArrowUpRight } from "lucide-react";
import { MatsetsebaneLogo } from "@/components/logo";
import { socialLinks } from "@/constants/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-black/40">
      {/* Grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      
      {/* Top gradient line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-x-0 -top-20 h-40 bg-[radial-gradient(ellipse_at_50%_100%,rgba(76,201,255,0.08),transparent_70%)]" />
      
      <div className="relative mx-auto max-w-7xl px-6 py-20">
        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[.3em] text-cyan-300/70">Ready to collaborate?</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Let&apos;s build the{" "}
            <span className="aurora-text">next thing.</span>
          </h2>
          <motion.a
            href="mailto:matsetsebanep@gmail.com"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-8 py-4 text-sm font-semibold text-white backdrop-blur-xl transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-100"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Start a conversation <ArrowUpRight size={16} />
          </motion.a>
        </motion.div>
        
        {/* Divider */}
        <div className="mb-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        {/* Bottom row */}
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          {/* Logo + copyright */}
          <div className="flex items-center gap-3">
            <MatsetsebaneLogo className="h-7 w-7" />
            <div>
              <p className="text-sm font-medium text-white">Matsetsebane Mojapelo</p>
              <p className="text-xs text-slate-500">© {new Date().getFullYear()} · All rights reserved</p>
            </div>
          </div>
          
          {/* Social links */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-cyan-300/40 hover:text-cyan-200 hover:shadow-[0_0_20px_rgba(76,201,255,0.15)]"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
          
          {/* Made with */}
          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            Crafted with <Heart size={12} className="text-red-400" /> and too much coffee
          </p>
        </div>
      </div>
    </footer>
  );
}
