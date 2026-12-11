"use client";

import { memo, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Download, Menu, Search, X } from "lucide-react";
import { MatsetsebaneLogo } from "@/components/logo";
import { useCommandPalette } from "@/components/command-palette";

const nav = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "The Guild", href: "#theguild" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const SiteHeader = memo(function SiteHeader() {
  const { scrollY } = useScroll();
  const { open } = useCommandPalette();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerBg = useTransform(scrollY, [0, 80], ["rgba(0,0,0,0.2)", "rgba(0,0,0,0.55)"]);
  const headerBorder = useTransform(scrollY, [0, 80], ["rgba(255,255,255,0.06)", "rgba(76,201,255,0.12)"]);
  const headerShadow = useTransform(scrollY, [0, 80], ["0 0 0px rgba(76,201,255,0)", "0 0 40px rgba(76,201,255,0.1)"]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.05, duration: 0.7, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-40 px-4 py-4"
    >
      <motion.nav
        aria-label="Primary"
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
              key={item.label}
              href={item.href}
              className="group relative rounded-md px-3 py-2 text-sm text-slate-300 transition hover:text-white"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              whileHover={{ y: -2 }}
            >
              <span className="absolute inset-x-2 bottom-1 h-px origin-center scale-x-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/70 to-cyan-400/0 transition-transform duration-300 group-hover:scale-x-100" />
              {item.label}
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={open}
            aria-label="Open quick command palette"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-white/10 bg-white/[.04] px-3 text-xs text-slate-300 transition hover:border-cyan-200/40 hover:text-white"
          >
            <Search size={14} className="text-cyan-200" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden rounded border border-white/10 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-white lg:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <motion.a
            href="/Plaza_Mojapelo_CV.pdf"
            download="Plaza_Mojapelo_CV.pdf"
            aria-label="Download CV"
            className="header-cv neon-border inline-flex min-h-10 items-center gap-2 rounded-md border border-cyan-200/25 bg-cyan-300 px-3 text-xs font-semibold text-slate-950 transition hover:bg-cyan-200 sm:px-4 sm:text-sm"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Download size={15} /> <span className="hidden sm:inline">Download CV</span><span className="sm:hidden">CV</span>
          </motion.a>
        </div>
      </motion.nav>

      {menuOpen ? (
        <nav
          aria-label="Mobile"
          className="mx-auto mt-2 flex max-w-7xl flex-col rounded-lg border border-white/10 bg-[#08111e]/95 p-2 shadow-xl backdrop-blur-2xl lg:hidden"
        >
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-md px-4 py-3 text-sm text-slate-200 transition hover:bg-white/[.06] hover:text-cyan-100"
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </motion.header>
  );
});
