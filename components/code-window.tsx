"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type Token = { t: string; c?: string };

const K = "text-violet-300"; // keywords
const S = "text-emerald-300"; // strings
const F = "text-cyan-300"; // functions / types
const C = "text-slate-500"; // comments
const N = "text-amber-300"; // numbers
const P = "text-slate-500"; // punctuation
const W = "text-slate-200"; // plain words

const snippets: { file: string; lang: string; lines: Token[][] }[] = [
  {
    file: "guild-room.js",
    lang: "javascript",
    lines: [
      [{ t: "const ", c: K }, { t: "joinRoom", c: F }, { t: " = async (", c: W }, { t: "channel", c: N }, { t: ") => {", c: P }],
      [{ t: "  const ", c: K }, { t: "member", c: W }, { t: " = await ", c: W }, { t: "presence", c: F }, { t: ".join(", c: P }, { t: "channel", c: W }, { t: ");", c: P }],
      [{ t: "  return ", c: K }, { t: "room", c: F }, { t: ".connect({", c: P }],
      [{ t: "    channel,", c: W }],
      [{ t: "    member,", c: W }],
      [{ t: "    mode: ", c: W }, { t: "'live'", c: S }],
      [{ t: "  });", c: P }],
      [{ t: "};", c: P }],
    ],
  },
  {
    file: "api.js",
    lang: "javascript",
    lines: [
      [{ t: "async function", c: K }, { t: " loadProjects", c: F }, { t: "() {", c: P }],
      [{ t: "  const", c: K }, { t: " res = ", c: W }, { t: "await", c: K }, { t: " fetch", c: F }, { t: "(", c: P }, { t: "'/api/projects'", c: S }, { t: ");", c: P }],
      [{ t: "  const", c: K }, { t: " { data } = ", c: W }, { t: "await", c: K }, { t: " res.", c: W }, { t: "json", c: F }, { t: "();", c: P }],
      [{ t: "  return", c: K }, { t: " data.", c: W }, { t: "filter", c: F }, { t: "((p) => p.featured);", c: W }],
      [{ t: "}", c: P }],
      [{ t: "// ships to production every Friday", c: C }],
    ],
  },
  {
    file: "query.sql",
    lang: "sql",
    lines: [
      [{ t: "SELECT", c: K }, { t: " p.title,", c: W }, { t: " COUNT", c: F }, { t: "(s.id) ", c: W }, { t: "AS", c: K }, { t: " stars", c: W }],
      [{ t: "FROM", c: K }, { t: " projects p", c: W }],
      [{ t: "JOIN", c: K }, { t: " stars s ", c: W }, { t: "ON", c: K }, { t: " s.project_id = p.id", c: W }],
      [{ t: "WHERE", c: K }, { t: " p.owner = ", c: W }, { t: "'matsetsebane'", c: S }],
      [{ t: "GROUP BY", c: K }, { t: " p.title", c: W }],
      [{ t: "ORDER BY", c: K }, { t: " stars ", c: W }, { t: "DESC", c: K }, { t: ";", c: P }],
    ],
  },
];

type Cell = { ch: string; c?: string };

function flatten(lines: Token[][]): { cells: Cell[]; lineBreaks: number[] } {
  const cells: Cell[] = [];
  const lineBreaks: number[] = [];
  lines.forEach((line, li) => {
    for (const tok of line) for (const ch of tok.t) cells.push({ ch, c: tok.c });
    if (li < lines.length - 1) {
      cells.push({ ch: "\n" });
      lineBreaks.push(cells.length);
    }
  });
  return { cells, lineBreaks };
}

export function CodeWindow() {
  const [si, setSi] = useState(0);
  const [idx, setIdx] = useState(0);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const snippet = snippets[si];
  const { cells } = flatten(snippet.lines);

  useEffect(() => {
    if (reducedRef.current) {
      setIdx(cells.length);
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    if (idx < cells.length) {
      timer = setTimeout(() => setIdx((i) => i + 1), idx === 0 ? 700 : 16 + Math.random() * 26);
    } else {
      timer = setTimeout(() => setIdx(-1), 2600); // -1 triggers wipe
    }
    return () => clearTimeout(timer);
  }, [idx, cells.length]);

  useEffect(() => {
    if (idx !== -1) return;
    const t = setTimeout(() => {
      setSi((s) => (s + 1) % snippets.length);
      setIdx(0);
    }, 260);
    return () => clearTimeout(t);
  }, [idx]);

  const visibleCells = idx === -1 ? [] : cells.slice(0, Math.max(idx, 0));
  const rows: Cell[][] = [[]];
  for (const cell of visibleCells) {
    if (cell.ch === "\n") rows.push([]);
    else rows[rows.length - 1].push(cell);
  }
  const totalLines = snippet.lines.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: -10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay: 0.35, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
      className="relative z-10 mx-auto w-full max-w-md"
      style={{ transformStyle: "preserve-3d" }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="neon-border"
      >
        <div className="glass holo-shimmer overflow-hidden rounded-xl">
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-300/80" />
            <span className="h-3 w-3 rounded-full bg-green-300/80" />
            <span className="ml-2 flex-1 truncate text-center font-mono text-[11px] text-slate-400">
              matsetsebane@dev | {snippet.file}
            </span>
            <span className="rounded border border-cyan-300/25 bg-cyan-300/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-cyan-200">
              {snippet.lang}
            </span>
          </div>

          {/* Code body */}
          <div className="min-h-[264px] px-4 py-4 font-mono text-[12px] leading-[1.7]">
            {rows.map((row, ri) => (
              <div key={`${si}-${ri}`} className="flex">
                <span className="w-6 select-none pr-3 text-right text-slate-600">{ri + 1}</span>
                <span className="flex-1 whitespace-pre-wrap break-words">
                  {row.map((cell, ci) => (
                    <span key={ci} className={cell.c ?? W}>
                      {cell.ch}
                    </span>
                  ))}
                  {/* Caret on the active line */}
                  {(idx < cells.length || idx === -1) && ri === rows.length - 1 && (
                    <motion.span
                      aria-hidden
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.55, repeat: Infinity }}
                      className="ml-0.5 inline-block h-[13px] w-[7px] translate-y-[2px] bg-cyan-300"
                    />
                  )}
                </span>
                {ri === rows.length - 1 && idx >= cells.length && (
                  <motion.span
                    aria-hidden
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.55, repeat: Infinity }}
                    className="ml-0.5 inline-block h-[13px] w-[7px] translate-y-[2px] bg-cyan-300"
                  />
                )}
              </div>
            ))}
            {/* Reserve remaining line numbers so height is stable */}
            {Array.from({ length: Math.max(0, totalLines - rows.length) }).map((_, i) => (
              <div key={`pad-${i}`} className="flex">
                <span className="w-6 select-none pr-3 text-right text-slate-600">{rows.length + i + 1}</span>
                <span>&nbsp;</span>
              </div>
            ))}
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2 font-mono text-[9px] uppercase tracking-[.18em] text-slate-500">
            <span className="flex items-center gap-1.5 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Compiling in real time
            </span>
            <span>utf-8 · ln {Math.min(rows.length || 1, totalLines)}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
