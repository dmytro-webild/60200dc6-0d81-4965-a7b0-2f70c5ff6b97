"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type LoaderWordmarkHandoffProps = {
  brand?: string;
  mark?: string;
  introDelay?: number;
  onComplete?: () => void;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const LoaderWordmarkHandoff = ({
  brand = "UNDEFEATED",
  mark,
  introDelay = 0.9,
  onComplete,
}: LoaderWordmarkHandoffProps) => {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");
  const finish = useRef(onComplete);
  const letters = Array.from(brand);

  useEffect(() => {
    finish.current = onComplete;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const alreadyLoaded = sessionStorage.getItem("undefeated_chrome_loaded");
      if (alreadyLoaded || reduce) {
        window.dispatchEvent(new Event("kit:intro"));
        setPhase("done");
        finish.current?.();
        return;
      }
      sessionStorage.setItem("undefeated_chrome_loaded", "true");
    }

    const leave = window.setTimeout(() => {
      window.dispatchEvent(new Event("kit:intro"));
      setPhase("out");
    }, introDelay * 1000);

    const end = window.setTimeout(() => {
      setPhase("done");
      finish.current?.();
    }, (introDelay + 0.3) * 1000);

    return () => {
      window.clearTimeout(leave);
      window.clearTimeout(end);
    };
  }, [reduce, introDelay]);

  if (phase === "done") return null;

  const out = phase === "out";

  return (
    <motion.div
      aria-hidden="true"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={{ clipPath: out ? "inset(0% 0% 100% 0%)" : "inset(0% 0% 0% 0%)" }}
      transition={{ duration: 0.3, ease: [0.52, 0, 0, 1] }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white ${
        out ? "pointer-events-none" : ""
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-grain-overlay opacity-20" />
      <div className="pointer-events-none absolute size-[400px] rounded-full bg-white/5 blur-3xl" />

      <motion.div
        animate={out ? { y: -24, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: EXPO_OUT }}
        className="relative z-10 flex flex-col items-center gap-3"
      >
        <div className="flex overflow-hidden pb-[0.15em] -mb-[0.15em] text-[length:var(--text-h2)] font-black tracking-[-0.04em]">
          {letters.map((char, i) => (
            <motion.div
              key={i}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.6, ease: EXPO_OUT, delay: 0.1 + i * 0.03 }}
              className="chrome-heading whitespace-pre drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
            >
              {char}
            </motion.div>
          ))}
        </div>

        {/* Shiny Underline Sweep */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: EXPO_OUT, delay: 0.3 }}
          className="h-[2px] w-48 bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_12px_rgba(255,255,255,0.8)]"
        />

        {mark && (
          <motion.p
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: EXPO_OUT, delay: 0.3 }}
            className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-400"
          >
            {mark}
          </motion.p>
        )}
      </motion.div>
    </motion.div>
  );
};

export default LoaderWordmarkHandoff;
