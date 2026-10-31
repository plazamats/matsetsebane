"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Award,
  Binary,
  Boxes,
  Code2,
  CornerDownLeft,
  Download,
  FileText,
  GitBranch,
  Home,
  Layers,
  BriefcaseBusiness,
  Mail,
  MessageSquareQuote,
  Rocket,
  Search,
  Server,
  Sparkles,
  TerminalSquare,
  User,
  Wrench,
} from "lucide-react";
import { projects, socialLinks } from "@/constants/site";
import { portfolioEvent } from "./achievements";

/* ─── Broadcasts ─── */
function engageHyperspace() {
  window.dispatchEvent(new CustomEvent("portfolio:warp"));
}

function enterMatrix() {
  window.dispatchEvent(new CustomEvent("portfolio:matrix"));
}

/* ─── Palette context ─── */
const CommandPaletteContext = createContext<{ open: () => void } | null>(null);

export function useCommandPalette() {
  const ctx = useContext(CommandPaletteContext);
  if (!ctx) throw new Error("useCommandPalette must be used within CommandPaletteProvider");
  return ctx;
}

type Item = {
  id: string;
  label: string;
  hint: string;
  group: "Navigate" | "Actions" | "Projects" | "Connect";
  icon: React.ComponentType<{ size?: number | string; className?: string }>;
  run: () => void;
};

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ─── Provider + global hotkey ─── */
export function CommandPaletteProvider({ children }: { children: ReactNode }) {
  const [openState, setOpenState] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => setOpenState(false), []);
  const open = useCallback(() => {
    setOpenState(true);
    portfolioEvent("palette");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpenState((v) => !v);
      }
      if (e.key === "Escape") setOpenState(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (openState) setTimeout(() => inputRef.current?.focus(), 40);
  }, [openState]);

  const items = useMemo<Item[]>(() => {
    const nav: Item[] = [
      { id: "nav-home", label: "Home", hint: "Hero", group: "Navigate", icon: Home, run: () => scrollToSection("home") },
      { id: "nav-about", label: "About Me", hint: "Focus areas & stats", group: "Navigate", icon: User, run: () => scrollToSection("about") },
      { id: "nav-skills", label: "Skills", hint: "Technology stack", group: "Navigate", icon: Wrench, run: () => scrollToSection("skills") },
      { id: "nav-guild", label: "The Guild", hint: "Featured product", group: "Navigate", icon: Boxes, run: () => scrollToSection("theguild") },
      { id: "nav-process", label: "Engineering Process", hint: "How software gets built", group: "Navigate", icon: Layers, run: () => scrollToSection("process") },
      { id: "nav-projects", label: "Projects", hint: "Project showcase", group: "Navigate", icon: Code2, run: () => scrollToSection("projects") },
      { id: "nav-timeline", label: "Timeline", hint: "The journey so far", group: "Navigate", icon: Rocket, run: () => scrollToSection("timeline") },
      { id: "nav-shiplog", label: "Ship Log", hint: "Commit activity heatmap", group: "Navigate", icon: Activity, run: () => scrollToSection("shiplog") },
      { id: "nav-certs", label: "Certifications", hint: "Credentials", group: "Navigate", icon: Award, run: () => scrollToSection("certifications") },
      { id: "nav-terminal", label: "Terminal", hint: "Interactive command line", group: "Navigate", icon: TerminalSquare, run: () => scrollToSection("terminal") },
      { id: "nav-testimonials", label: "Testimonials", hint: "What people say", group: "Navigate", icon: MessageSquareQuote, run: () => scrollToSection("testimonials") },
      { id: "nav-contact", label: "Contact", hint: "Get in touch", group: "Navigate", icon: Mail, run: () => scrollToSection("contact") },
    ];

    const actions: Item[] = [
      {
        id: "act-matrix",
        label: "Enter the Matrix",
        hint: "Easter egg",
        group: "Actions",
        icon: Binary,
        run: () => enterMatrix(),
      },
      {
        id: "act-warp",
        label: "Engage Hyperspace",
        hint: "Easter egg",
        group: "Actions",
        icon: Rocket,
        run: () => engageHyperspace(),
      },
      {
        id: "act-cv",
        label: "Download CV",
        hint: "PDF",
        group: "Actions",
        icon: Download,
        run: () => {
          window.open("/Matsetsebane-Mojapelo-CV.pdf", "_blank");
          portfolioEvent("cv");
        },
      },
      {
        id: "act-hire",
        label: "Hire me",
        hint: "Open email draft",
        group: "Actions",
        icon: Sparkles,
        run: () => (window.location.href = "mailto:hello@matsetsebane.dev?subject=Let's%20build%20something"),
      },
    ];

    const projectItems: Item[] = projects.map((p) => ({
      id: `proj-${p.title}`,
      label: p.title,
      hint: p.technologies.slice(0, 2).join(" · "),
      group: "Projects",
      icon: Code2,
      run: () => scrollToSection("projects"),
    }));

    const connect: Item[] = socialLinks.map((s) => ({
      id: `soc-${s.label}`,
      label: s.label,
      hint: s.href.replace("https://", "").replace("mailto:", ""),
      group: "Connect",
      icon: s.label === "GitHub" ? GitBranch : s.label === "LinkedIn" ? BriefcaseBusiness : Mail,
      run: () => window.open(s.href, "_blank"),
    }));

    return [...actions, ...projectItems, ...connect, ...nav];
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <CommandPaletteContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {openState && <PaletteDialog items={items} onClose={close} inputRef={inputRef} />}
      </AnimatePresence>
    </CommandPaletteContext.Provider>
  );
}

/* ─── Dialog ─── */
function PaletteDialog({
  items,
  onClose,
  inputRef,
}: {
  items: Item[];
  onClose: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const execute = useCallback(
    (item?: Item) => {
      const target = item ?? filtered[active];
      if (!target) return;
      onClose();
      setTimeout(target.run, 120);
    },
    [filtered, active, onClose]
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute();
    }
  };

  let lastGroup = "";

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[14vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(76,201,255,0.12),transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, y: -18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -12, scale: 0.98 }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-[#070b13]/95 shadow-depth-lg backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top shimmer edge */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />

        {/* Search row */}
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
          <Search size={17} className="shrink-0 text-cyan-200/80" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search sections, projects, actions…"
            aria-label="Command palette search"
            className="min-h-[52px] w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <kbd className="hidden shrink-0 rounded border border-white/10 bg-white/[.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:block">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div ref={listRef} className="max-h-[46vh] overflow-y-auto overscroll-contain p-2">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-10 text-center">
              <Server size={20} className="text-slate-600" />
              <p className="text-sm text-slate-500">No results for “{query}”.</p>
            </div>
          ) : (
            filtered.map((item, i) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              const Icon = item.icon;
              const isActive = i === active;
              return (
                <div key={item.id}>
                  {showGroup && (
                    <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[.24em] text-slate-500">
                      {item.group}
                    </p>
                  )}
                  <button
                    data-index={i}
                    onMouseMove={() => setActive(i)}
                    onClick={() => execute(item)}
                    className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-400/15 to-violet-400/10 text-white"
                        : "text-slate-300 hover:bg-white/[.04]"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border transition ${
                        isActive
                          ? "border-cyan-300/40 bg-cyan-300/10 text-cyan-200"
                          : "border-white/10 bg-white/[.04] text-slate-400"
                      }`}
                    >
                      <Icon size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{item.label}</span>
                      <span className="block truncate font-mono text-[11px] text-slate-500">{item.hint}</span>
                    </span>
                    {isActive ? (
                      <CornerDownLeft size={14} className="shrink-0 text-cyan-300" />
                    ) : (
                      <FileText size={14} className="shrink-0 text-transparent" />
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer hints */}
        <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[.18em] text-slate-500">
          <span className="flex items-center gap-1.5">
            <ArrowRight size={11} className="-rotate-45" /> navigate
          </span>
          <span className="flex items-center gap-1.5">
            <CornerDownLeft size={11} /> select
          </span>
          <span>matsetsebane.dev</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
