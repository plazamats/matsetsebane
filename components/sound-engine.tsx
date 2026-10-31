"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface SoundEngineAPI {
  playTick: () => void;
  playWhoosh: () => void;
  playPing: () => void;
  muted: boolean;
  toggleMute: () => void;
}

/* ------------------------------------------------------------------ */
/*  Context                                                            */
/* ------------------------------------------------------------------ */

const SoundCtx = createContext<SoundEngineAPI>({
  playTick: () => {},
  playWhoosh: () => {},
  playPing: () => {},
  muted: true,
  toggleMute: () => {},
});

export const useSoundEngine = () => useContext(SoundCtx);

/* ------------------------------------------------------------------ */
/*  Provider + Toggle                                                  */
/* ------------------------------------------------------------------ */

export function SoundEngine({ children }: { children: ReactNode }) {
  const ctxRef = useRef<AudioContext | null>(null);
  const [muted, setMuted] = useState(true);
  const [prefersReduced, setPrefersReduced] = useState(false);

  /* Detect prefers-reduced-motion */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  /* Lazily create AudioContext (must be after user gesture) */
  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const canPlay = useCallback(
    () => !muted && !prefersReduced,
    [muted, prefersReduced],
  );

  /* ---- Tick: tiny sine blip ~800 Hz, 30 ms, volume 0.02 ---- */
  const playTick = useCallback(() => {
    if (!canPlay()) return;
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 800;
    gain.gain.setValueAtTime(0.02, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.03);
    osc.connect(gain).connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.03);
  }, [canPlay, getCtx]);

  /* ---- Whoosh: filtered noise sweep, 200 ms, volume 0.03 ---- */
  const playWhoosh = useCallback(() => {
    if (!canPlay()) return;
    const ctx = getCtx();
    const duration = 0.2;

    /* White-noise buffer */
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    /* Band-pass filter sweep */
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 2;
    filter.frequency.setValueAtTime(400, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(
      2000,
      ctx.currentTime + duration,
    );

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      ctx.currentTime + duration,
    );

    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(ctx.currentTime);
    src.stop(ctx.currentTime + duration);
  }, [canPlay, getCtx]);

  /* ---- Ping: bell-like ~1200 Hz, 150 ms, volume 0.04 ---- */
  const playPing = useCallback(() => {
    if (!canPlay()) return;
    const ctx = getCtx();
    const duration = 0.15;

    /* Fundamental */
    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.value = 1200;

    /* Harmonic overtone for bell character */
    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.value = 1200 * 2.756; // inharmonic ratio → metallic bell

    const gain1 = ctx.createGain();
    gain1.gain.setValueAtTime(0.04, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(
      0.0001,
      ctx.currentTime + duration,
    );

    const gain2 = ctx.createGain();
    gain2.gain.setValueAtTime(0.015, ctx.currentTime);
    gain2.gain.exponentialRampToValueAtTime(
      0.0001,
      ctx.currentTime + duration,
    );

    osc1.connect(gain1).connect(ctx.destination);
    osc2.connect(gain2).connect(ctx.destination);

    osc1.start(ctx.currentTime);
    osc2.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + duration);
    osc2.stop(ctx.currentTime + duration);
  }, [canPlay, getCtx]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      if (prev) {
        /* Turning sound on resumes context after a user gesture */
        getCtx();
      }
      return !prev;
    });
  }, [getCtx]);

  const api: SoundEngineAPI = {
    playTick,
    playWhoosh,
    playPing,
    muted,
    toggleMute,
  };

  return (
    <SoundCtx.Provider value={api}>
      {children}

      {/* ---------- Mute toggle button (bottom-right) ---------- */}
      <button
        onClick={toggleMute}
        aria-label={muted ? "Unmute sounds" : "Mute sounds"}
        className="fixed bottom-5 right-5 z-50 flex h-10 w-10 items-center justify-center rounded-full
                   border border-white/10 bg-black/40 backdrop-blur-md
                   text-white/60 transition-colors hover:bg-white/10 hover:text-white"
      >
        {muted ? (
          /* Speaker off icon */
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          /* Speaker on icon */
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        )}
      </button>
    </SoundCtx.Provider>
  );
}
