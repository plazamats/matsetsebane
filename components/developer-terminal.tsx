"use client";

import { FormEvent, KeyboardEvent, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send, Terminal } from "lucide-react";
import { terminalResponses, terminalAliases } from "@/constants/site";
import { Button, SectionHeading } from "@/components/ui";
import { portfolioEvent } from "@/components/achievements";

type Line = { type: "input" | "output"; text: string };

const BOOT_LINES: Line[] = [
  { type: "output", text: "MatsetsebaneOS v2.0 | software engineering console." },
  { type: "output", text: "Type 'help' to explore. ↑/↓ for history." },
];

export function DeveloperTerminal() {
  const [lines, setLines] = useState<Line[]>(BOOT_LINES);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const historyIndex = useRef(-1);
  const draft = useRef("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const commands = useMemo(() => Object.keys(terminalResponses), []);

  function submit(event: FormEvent) {
    event.preventDefault();
    const raw = value.trim().toLowerCase();
    if (!raw) return;

    portfolioEvent("terminal");

    setHistory((h) => [...h, raw]);
    historyIndex.current = -1;
    draft.current = "";

    if (raw === "clear") {
      setLines([]);
      setValue("");
      return;
    }

    if (raw === "warp" || raw === "hyperspace") {
      window.dispatchEvent(new CustomEvent("portfolio:warp"));
    }

    if (raw === "matrix") {
      window.dispatchEvent(new CustomEvent("portfolio:matrix"));
    }

    const command = terminalAliases[raw] ?? raw;
    const response =
      terminalResponses[command] ??
      (command.startsWith("sudo")
        ? ["[sudo] Nice try. Matsetsebane already has root on his own stack."]
        : [`Unknown command: ${command}. Try: ${commands.join(", ")}, clear.`]);

    setLines((current) => [
      ...current,
      { type: "input", text: `> ${raw}` },
      ...response.map((text) => ({ type: "output" as const, text })),
    ]);
    setValue("");

    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      if (historyIndex.current === -1) {
        draft.current = value;
        historyIndex.current = history.length - 1;
      } else if (historyIndex.current > 0) {
        historyIndex.current -= 1;
      }
      setValue(history[historyIndex.current]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex.current === -1) return;
      if (historyIndex.current < history.length - 1) {
        historyIndex.current += 1;
        setValue(history[historyIndex.current]);
      } else {
        historyIndex.current = -1;
        setValue(draft.current);
      }
    }
  }

  return (
    <section className="section-shell" id="terminal">
      <div className="section-inner">
        <SectionHeading
          eyebrow="Interactive Terminal"
          title="A command line that knows the résumé."
          text="Recruiters can query skills, projects, and contact details, or discover a few easter eggs."
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="glass overflow-hidden rounded-lg"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-300" />
              <span className="h-3 w-3 rounded-full bg-green-300" />
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <Terminal size={14} /> matsetsebane@dev ~ zsh
            </div>
          </div>
          <div ref={scrollRef} className="min-h-[320px] max-h-[420px] space-y-2 overflow-y-auto p-5 font-mono text-sm">
            {lines.map((line, index) => (
              <p key={`${line.text}-${index}`} className={line.type === "input" ? "text-white" : "text-cyan-100/80"}>
                {line.text}
              </p>
            ))}
            <form onSubmit={submit} className="flex items-center gap-2 pt-3">
              <span className="text-cyan-300">➜</span>
              <span className="text-violet-300">~</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                onKeyDown={onKeyDown}
                className="min-w-0 flex-1 bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
                placeholder="help"
                aria-label="Terminal command"
                autoCapitalize="off"
                autoComplete="off"
                spellCheck={false}
              />
              <Button type="submit" variant="ghost" className="h-9 min-h-9 px-3">
                <Send size={15} /> Run
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
