"use client";

import { memo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Download, Search } from "lucide-react";
import { MatsetsebaneLogo } from "@/components/logo";
import { useCommandPalette } from "@/components/command-palette";

const nav = ["About", "Skills", "The Guild", "Process", "Projects", "Ship Log", "Contact"];

export const SiteHeader = memo(function SiteHeader() {
  const { scrollY } = useScroll();
  const { open } = useCommandPalette();
  const headerBg = useTransform(scrollY, [0, 80], ["rgba(0,0,0,0.2)", "rgba(0,0,0,0.55)"]);
  const headerBorder = useTransform(scrollY, [0, 80], ["rgba(255,255,255,0.06)", "rgba(76,201,255,0.12)"]);
  const headerShadow = useTransform(scrollY, [0, 80], ["0 0 0px rgba(76,201,255,0)", "0 0 40px rgba(76,201,255,0.1)"]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.05, duration: 0.7, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-40 px-4 py-4"
    >
      <motion.nav
        style={{
          backgroundColor: headerBg,
          borderColor: headerBorder,
          boxShadow: headerShadow,
        }}
        className="mx-auto flex max-w-7xl items-center justify-between rounded-lg border px-4 py-3 backdrop-blur-2xl"
      >
        <motion.a
          href="#home"
          className="flex items-center gap-3"
          aria-label="Go to hero section"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <div className="logo-glow-pulse">
            <MatsetsebaneLogo className="h-9 w-9" />
          </div>
          <span className="hidden text-sm font-semibold tracking-wide text-white sm:inline">
            Matsetsebane Mojapelo
          </span>
        </motion.a>

        <div className="hidden items-center gap-1 lg:flex">
          {nav.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
              className="relative rounded-md px-3 py-2 text-sm text-slate-300 transition hover:text-white group"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              whileHover={{ y: -2 }}
            >
              <span className="absolute inset-x-2 bottom-1 h-px bg-gradient-to-r from-cyan-400/0 via-cyan-400/70 to-cyan-400/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              {item}
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            onClick={open}
            aria-label="Open command palette"
            title="Command palette (Ctrl+K)"
            className="neon-border inline-flex min-h-10 items-center gap-2 rounded-md border border-cyan-400/20 bg-cyan-500/10 px-3 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Search size={14} />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-cyan-300/25 bg-black/30 px-1.5 py-0.5 font-mono text-[10px] tracking-wider md:inline">
              CTRL K
            </kbd>
          </motion.button>

          <motion.a
            href="/Matsetsebane-Mojapelo-CV.pdf"
            className="neon-border hidden min-h-10 items-center gap-2 rounded-md border border-white/10 bg-white/[.06] px-3 text-sm font-semibold text-cyan-50 transition hover:bg-white/10 sm:inline-flex"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Download size={16} /> CV
          </motion.a>
        </div>
      </motion.nav>
    </motion.header>
  );
});
