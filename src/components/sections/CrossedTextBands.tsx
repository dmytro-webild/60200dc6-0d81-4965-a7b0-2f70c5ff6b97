"use client";

import { motion, useReducedMotion } from "motion/react";

const PHRASE = "STAY UNDEFEATED /// UGC /// E-COMMERCE /// TRADING /// SALES /// SOCIAL MEDIA & CONTENT /// MINDSET";

export default function CrossedTextBands() {
  const reduce = useReducedMotion();

  const items = Array.from({ length: 4 }, () => PHRASE);

  return (
    <section aria-label="Skill Tracks Marquee" className="relative z-[45] overflow-hidden py-16 md:py-24">
      {/* Background glow behind crossed bands */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[250px] w-[70vw] rounded-full bg-white/[0.03] blur-3xl" />
      </div>

      <div className="relative flex flex-col justify-center gap-2 py-8">
        {/* Band 1 - Angled -2.5deg, Scrolling Left */}
        <div className="relative z-10 w-[120%] -translate-x-[5%] -rotate-[2.5deg] border-y border-white/20 bg-zinc-950/90 py-3 shadow-[0_0_30px_rgba(0,0,0,0.9)] backdrop-blur-md">
          <div className="flex overflow-hidden whitespace-nowrap">
            <motion.div
              animate={reduce ? undefined : { x: ["0%", "-50%"] }}
              transition={{ duration: 25, ease: "linear", repeat: Infinity }}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {items.concat(items).map((text, i) => (
                <span
                  key={i}
                  className="font-mono text-sm sm:text-base md:text-lg font-bold uppercase tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 via-white to-zinc-300 drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]"
                >
                  {text}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Band 2 - Angled +2.5deg, Scrolling Right */}
        <div className="relative z-20 w-[120%] -translate-x-[5%] rotate-[2.5deg] border-y border-white/30 bg-zinc-900/95 py-3 shadow-[0_0_40px_rgba(0,0,0,0.95)] backdrop-blur-md">
          <div className="flex overflow-hidden whitespace-nowrap">
            <motion.div
              animate={reduce ? undefined : { x: ["-50%", "0%"] }}
              transition={{ duration: 25, ease: "linear", repeat: Infinity }}
              className="flex shrink-0 items-center gap-8 pr-8"
            >
              {items.concat(items).map((text, i) => (
                <span
                  key={i}
                  className="chrome-heading font-mono text-sm sm:text-base md:text-lg font-extrabold uppercase tracking-[0.25em] drop-shadow-[0_2px_12px_rgba(255,255,255,0.25)]"
                >
                  {text}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
