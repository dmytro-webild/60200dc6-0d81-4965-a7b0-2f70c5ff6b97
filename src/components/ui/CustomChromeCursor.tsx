"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "motion/react";

export default function CustomChromeCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 350, mass: 0.5 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const fineHoverMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const coarseMq = window.matchMedia("(pointer: coarse)");

    const canUseCursor = () =>
      fineHoverMq.matches && !coarseMq.matches && window.innerWidth >= 1024;

    if (!canUseCursor()) {
      setIsVisible(false);
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (!canUseCursor() || e.pointerType !== "mouse") {
        setIsVisible(false);
        return;
      }

      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (
        target?.closest("a, button, [role='button'], input, textarea, select, .kit-card, .chrome-card, [data-interactive]")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        setIsVisible(false);
        setIsHovered(false);
      }
    };

    const handleTouchStart = () => {
      setIsVisible(false);
      setIsHovered(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleEnvironmentChange = () => {
      if (!canUseCursor()) {
        setIsVisible(false);
        setIsHovered(false);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("resize", handleEnvironmentChange, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    fineHoverMq.addEventListener("change", handleEnvironmentChange);
    coarseMq.addEventListener("change", handleEnvironmentChange);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("resize", handleEnvironmentChange);
      document.removeEventListener("mouseleave", handleMouseLeave);
      fineHoverMq.removeEventListener("change", handleEnvironmentChange);
      coarseMq.removeEventListener("change", handleEnvironmentChange);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden overflow-hidden lg:[@media(hover:hover)_and_(pointer:fine)]:block">
      {/* Outer Chrome Expanding Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 56 : 32,
          height: isHovered ? 56 : 32,
          borderColor: isHovered ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.4)",
          backgroundColor: isHovered ? "rgba(255, 255, 255, 0.06)" : "rgba(255, 255, 255, 0)",
          boxShadow: isHovered
            ? "0 0 20px rgba(255, 255, 255, 0.35), inset 0 0 10px rgba(255, 255, 255, 0.15)"
            : "0 0 10px rgba(255, 255, 255, 0.1)",
        }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        className="rounded-full border border-white/50 backdrop-blur-[1px]"
      />

      {/* Center Chrome Solid Dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovered ? 1.4 : 1,
        }}
        transition={{ type: "spring", damping: 25, stiffness: 400 }}
        className="size-2 rounded-full bg-gradient-to-tr from-zinc-300 via-white to-zinc-400 shadow-[0_0_8px_rgba(255,255,255,0.9)]"
      />
    </div>
  );
}
