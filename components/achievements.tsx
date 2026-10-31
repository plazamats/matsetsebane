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
import { Award, Binary, Briefcase, Command, Compass, Lock, Rocket, TerminalSquare, Trophy, Zap } from "lucide-react";

/* ─── Public helper: emit a portfolio lifecycle event ─── */
export function portfolioEvent(type: string) {
  window.dispatchEvent(new CustomEvent("portfolio:event", { detail: { type } }));
}

type Achievement = {
  id: string;
  title: string;
  desc: string;
  icon: typeof Rocket;
};

const ACHIEVEMENTS: Achievement[] = [
  { id: "welcome", title: "Welcome Aboard", desc: "You landed on the deck.", icon: Rocket },
  { id: "navigator", title: "Navigator", desc: "Opened the command palette (Ctrl+K).", icon: Command },
  { id: "explorer", title: "Deep Explorer", desc: "Visited 5 sections of the portfolio.", icon: Compass },
  { id: "completist", title: "Completionist", desc: "Explored every single section.", icon: Trophy },
  { id: "hacker", title: "Console Hacker", desc: "Ran a command in the developer terminal.", icon: TerminalSquare },
  { id: "recruiter", title: "The Recruiter", desc: "Grabbed the CV. Excellent taste.", icon: Briefcase },
  { id: "warp-driver", title: "Warp Driver", desc: "Engaged hyperspace.", icon: Zap },
  { id: "matrix", title: "Red Pill", desc: "You found the Matrix.", icon: Binary },
];

const SECTION_IDS = ["about", "skills", "theguild", "process", "projects", "shiplog", "timeline", "certifications", "terminal", "testimonials", "contact"];
const STORAGE_KEY = "mm-achievements-v1";

type UnlockedMap = Record<string, number>;

function loadUnlocked(): UnlockedMap {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}") as UnlockedMap;
  } catch {
    return {};
  }
}

const Ctx = createContext<{ unlocked: UnlockedMap; reset: () => void } | null>(null);

export function useAchievements() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAchievements must be used within AchievementProvider");
  return v;
}

export function AchievementProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState<UnlockedMap>({});
  const [toasts, setToasts] = useState<Achievement[]>([]);
  const seenSections = useRef<Set<string>>(new Set());
  const hydrated = useRef(false);

  // Hydrate from localStorage once on mount
  useEffect(() => {
    setUnlocked(loadUnlocked());
    hydrated.current = true;
  }, []);

  const enqueueToast = useCallback((a: Achievement) => {
    setToasts((q) => (q.some((t) => t.id === a.id) ? q : [...q, a]));
    setTimeout(() => {
      setToasts((q) => q.filter((t) => t.id !== a.id));
    }, 3600);
  }, []);

  const unlock = useCallback(
    (id: string) => {
      setUnlocked((prev) => {
        if (prev[id]) return prev;
        const next = { ...prev, [id]: Date.now() };
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* storage unavailable */
        }
        const def = ACHIEVEMENTS.find((a) => a.id === id);
        if (def) enqueueToast(def);
        return next;
      });
    },
    [enqueueToast]
  );

  // Welcome achievement shortly after load
  useEffect(() => {
    const t = setTimeout(() => unlock("welcome"), 2400);
    return () => clearTimeout(t);
  }, [unlock]);

  // Section visit tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          seenSections.current.add(entry.target.id);
          if (seenSections.current.size >= 5) unlock("explorer");
          if (seenSections.current.size >= SECTION_IDS.length) unlock("completist");
        }
      },
      { threshold: 0.35 }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [unlock]);

  // Custom events + CV clicks
  useEffect(() => {
    const onEvent = (e: Event) => {
      const type = (e as CustomEvent<{ type?: string }>).detail?.type;
      if (type === "palette") unlock("navigator");
      if (type === "terminal") unlock("hacker");
      if (type === "cv") unlock("recruiter");
    };
    const onWarp = () => unlock("warp-driver");
    const onMatrix = () => unlock("matrix");
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('a[href*="CV.pdf"]')) unlock("recruiter");
    };
    window.addEventListener("portfolio:event", onEvent);
    window.addEventListener("portfolio:warp", onWarp);
    window.addEventListener("portfolio:matrix", onMatrix);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("portfolio:event", onEvent);
      window.removeEventListener("portfolio:warp", onWarp);
      window.removeEventListener("portfolio:matrix", onMatrix);
      document.removeEventListener("click", onClick);
    };
  }, [unlock]);

  const value = useMemo(
    () => ({
      unlocked,
      reset: () => {
        try {
          window.localStorage.removeItem(STORAGE_KEY);
      } catch {
          /* noop */
        }
        setUnlocked({});
        seenSections.current.clear();
      },
    }),
    [unlocked]
  );

  const count = Object.keys(unlocked).length;

  return (
    <Ctx.Provider value={value}>
      {children}

      {/* Discovery HUD */}
      <AchievementHUD unlocked={unlocked} count={count} total={ACHIEVEMENTS.length} />

      {/* Unlock toasts */}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[110] flex w-[300px] flex-col gap-2">
        <AnimatePresence>
          {toasts.map((a) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="glass pointer-events-auto flex items-center gap-3 rounded-xl border border-cyan-300/25 p-3 shadow-depth-md"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
                <a.icon size={18} />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[9px] uppercase tracking-[.24em] text-cyan-200/80">
                  Achievement Unlocked
                </span>
                <span className="block truncate text-sm font-semibold text-white">{a.title}</span>
                <span className="block truncate text-xs text-slate-400">{a.desc}</span>
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}

function AchievementHUD({
  unlocked,
  count,
  total,
}: {
  unlocked: UnlockedMap;
  count: number;
  total: number;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-5 left-5 z-[85] hidden sm:block">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle achievements"
        className="neon-border inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-black/55 px-4 font-mono text-xs text-slate-200 backdrop-blur-xl transition hover:border-cyan-300/40"
      >
        <Award size={14} className="text-cyan-300" />
        {count}/{total}
        <span className="hidden md:inline">discovered</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="glass absolute bottom-12 left-0 w-[320px] rounded-xl p-3"
          >
            <p className="mb-2 px-1 font-mono text-[9px] uppercase tracking-[.28em] text-slate-500">
              Exploration Log
            </p>
            <ul className="space-y-1.5">
              {ACHIEVEMENTS.map((a) => {
                const got = !!unlocked[a.id];
                return (
                  <li
                    key={a.id}
                    className={`flex items-center gap-2.5 rounded-lg px-2 py-1.5 ${
                      got ? "bg-cyan-300/[.07]" : ""
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${
                        got
                          ? "border-cyan-300/35 bg-cyan-300/10 text-cyan-200"
                          : "border-white/10 bg-white/[.03] text-slate-600"
                      }`}
                    >
                      {got ? <a.icon size={13} /> : <Lock size={11} />}
                    </span>
                    <span className={`text-xs ${got ? "text-white" : "text-slate-500"}`}>
                      {got ? `${a.title}: ${a.desc}` : a.title}
                    </span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
