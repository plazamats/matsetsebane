"use client";

import { useEffect, useId, useRef } from "react";
import { motion } from "framer-motion";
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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without HTMLDialogElement.prototype.closedBy
    let removeFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      removeFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      removeFallback?.();
      if (dialog.open) dialog.close();
    };
  }, [onClose]);

  const requestClose = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="case-study-dialog glass m-auto max-h-[86vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-xl p-0 text-white shadow-depth-lg"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
        className="relative p-6 sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_at_50%_0%,rgba(76,201,255,0.14),transparent_70%)]"
        />

        {/* Giant watermark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-10 select-none font-mono text-[200px] font-bold leading-none text-white/[.03]"
        >
          {project.title.charAt(0)}
        </span>

        <button
          type="button"
          onClick={requestClose}
          aria-label="Close case study"
          autoFocus
          className="relative float-right inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-black/40 text-slate-300 transition hover:border-cyan-300/40 hover:text-white"
        >
          <X size={16} />
        </button>

        <p className="font-mono text-[10px] uppercase tracking-[.3em] text-cyan-200">
          Project Case Study
        </p>
        <h1 id={titleId} className="mt-2 pr-12 text-3xl font-semibold text-white sm:text-4xl">
          <span className="aurora-text">{project.title}</span>
        </h1>
        {extra && <p className="mt-1 font-mono text-sm text-violet-200/80">{extra.tagline}</p>}

        <p className="mt-5 max-w-2xl leading-7 text-slate-300">{project.description}</p>

        {/* Metrics */}
        {extra && (
          <div className="mt-6 grid grid-cols-3 gap-3">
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
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 + i * 0.05 }}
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
              className="neon-border magnetic inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/[.05] px-4 text-sm font-semibold text-white transition hover:border-cyan-300/40"
            >
              <GitBranch size={16} /> View Code
            </a>
          ) : null}
          <a
            href="#contact"
            onClick={requestClose}
            className="magnetic neon-border inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-md bg-white px-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
          >
            <ExternalLink size={16} /> Discuss This Build
          </a>
        </div>
      </motion.div>
    </dialog>
  );
}
