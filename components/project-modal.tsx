"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, GitBranch, X } from "lucide-react";
import { projectExtras, projects } from "@/constants/site";

type Project = (typeof projects)[number];
type Extra = (typeof projectExtras)[string];

export function ProjectModal({
  project,
  extra,
  onClose,
}: {
  project: Project;
  extra?: Extra;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[95] flex items-center justify-center px-4 py-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(76,201,255,0.14),transparent_60%)]" />

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.97 }}
          transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
          className="glass relative z-10 max-h-[86vh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-xl p-6 sm:p-8"
        >
          {/* Giant watermark */}
          <span
            aria-hidden
            className="pointer-events-none absolute -right-4 -top-10 select-none font-mono text-[200px] font-bold leading-none text-white/[.03]"
          >
            {project.title.charAt(0)}
          </span>

          <button
            onClick={onClose}
            aria-label="Close case study"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-black/40 text-slate-300 transition hover:border-cyan-300/40 hover:text-white"
          >
            <X size={16} />
          </button>

          <p className="font-mono text-[10px] uppercase tracking-[.3em] text-cyan-200">
            Project Case Study
          </p>
          <h3 className="mt-2 pr-10 text-3xl font-semibold text-white sm:text-4xl">
            <span className="aurora-text">{project.title}</span>
          </h3>
          {extra && <p className="mt-1 font-mono text-sm text-violet-200/80">{extra.tagline}</p>}

          <p className="mt-5 max-w-2xl leading-7 text-slate-300">{project.description}</p>

          {/* Metrics */}
          {extra && (
            <div className="mt-6 grid grid-cols-3 gap-3" style={{ perspective: "600px" }}>
              {extra.metrics.map((m) => (
                <div
                  key={m.label}
                  className="holo-shimmer rounded-lg border border-white/10 bg-black/35 p-3 text-center"
                >
                  <p className="text-xl font-semibold text-white">{m.value}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[.14em] text-slate-400">{m.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Highlights */}
          {extra && (
            <ul className="mt-6 space-y-2.5">
              {extra.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.08 }}
                  className="flex items-start gap-2.5 text-sm leading-6 text-slate-200"
                >
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyan-300" />
                  {h}
                </motion.li>
              ))}
            </ul>
          )}

          {/* Tech chips */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="tag-glow rounded-md border border-white/10 bg-white/[.05] px-2.5 py-1 text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap gap-3">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="neon-border magnetic inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/[.05] px-4 text-sm font-semibold text-white hover:border-cyan-300/40"
              >
                <GitBranch size={16} /> View Code
              </a>
            ) : null}
            <a
              href="#contact"
              onClick={onClose}
              className="magnetic neon-border inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-white px-4 text-sm font-semibold text-slate-950 hover:shadow-glow"
            >
              <ExternalLink size={16} /> Discuss This Build
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
