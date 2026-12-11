"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Rocket } from "lucide-react";

/**
 * Back-to-top rocket: appears after scrolling, launches with
 * a hyperspace starfield burst when clicked.
 */
export function RocketTop() {
  const [show, setShow] = useState(false);
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const launch = () => {
    setLaunching(true);
    window.dispatchEvent(new CustomEvent("portfolio:warp"));
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      setLaunching(false);
      setShow(false);
    }, 900);
  };

  return (
    <AnimatePresence>
      {(show || launching) && (
        <motion.button
          key="rocket"
          type="button"
          onClick={launch}
          aria-label="Launch back to top"
          initial={{ opacity: 0, y: 24, scale: 0.8 }}
          animate={
            launching
              ? { opacity: 1, y: -140, scale: 1.1, rotate: -8 }
              : { opacity: 1, y: 0, scale: 1, rotate: 0 }
          }
          exit={{ opacity: 0, y: -60, scale: 0.7 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          whileHover={{ y: -4, scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className="neon-border group fixed bottom-5 right-5 z-[80] flex h-12 w-12 items-center justify-center rounded-full border border-cyan-300/30 bg-black/60 text-cyan-200 shadow-depth-md backdrop-blur-xl transition-colors hover:border-cyan-300/60 hover:text-white"
        >
          <Rocket size={19} className="-rotate-45 transition-transform group-hover:-translate-y-0.5" />
          {/* Engine flames */}
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              aria-hidden
              className={`absolute bottom-1 h-1 w-1 rounded-full ${
                i === 1 ? "bg-violet-400" : "bg-cyan-300"
              }`}
              style={{ left: `${16 + i * 6}px` }}
              animate={{ opacity: [0.2, 0.9, 0.2], y: [2, 8, 14] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.12 }}
            />
          ))}
        </motion.button>
      )}
    </AnimatePresence>
  );
}
