"use client";

import { Fragment, useState, useEffect, useRef, type MouseEvent } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Spec = { label?: string; value: string };

export type Plan = {
  title: string;
  description?: string;
  price: string;
  period?: string;
  badge?: string;
  highlighted?: boolean;
  specs?: Spec[];
  button?: { text: string; href: string };
};

type PricingScopeColumnsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};

const CountUpPrice = ({ price, reduce }: { price: string; reduce: boolean }) => {
  const [displayPrice, setDisplayPrice] = useState(reduce ? price : "$0");
  const ref = useRef<HTMLParagraphElement>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    if (reduce || completedRef.current) {
      setDisplayPrice(price);
      return;
    }
    const match = price.match(/\d[\d,]*/);
    if (!match) {
      setDisplayPrice(price);
      completedRef.current = true;
      return;
    }
    const rawVal = match[0].replace(/,/g, "");
    const target = parseInt(rawVal, 10);
    const matchIndex = match.index ?? 0;
    const prefix = price.slice(0, matchIndex);
    const suffix = price.slice(matchIndex + match[0].length);

    setDisplayPrice(`${prefix}0${suffix}`);

    let startTimestamp: number | null = null;
    const duration = 900;
    let animId = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!started && entries.some((entry) => entry.isIntersecting)) {
          started = true;
          observer.disconnect();
          const step = (timestamp: number) => {
            if (startTimestamp === null) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            if (progress >= 1) {
              completedRef.current = true;
              setDisplayPrice(price);
              return;
            }
            const easeOut = 1 - (1 - progress) * (1 - progress);
            const current = Math.round(easeOut * target);
            setDisplayPrice(`${prefix}${current.toLocaleString("en-US")}${suffix}`);
            animId = requestAnimationFrame(step);
          };
          animId = requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      observer.disconnect();
      if (animId) cancelAnimationFrame(animId);
    };
  }, [price, reduce]);

  return (
    <p
      ref={ref}
      className="whitespace-nowrap text-[length:min(var(--text-h2),17cqi)] font-extrabold leading-[1] tracking-[var(--heading-tracking)] text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.3)]"
    >
      {displayPrice}
    </p>
  );
};

const TiltGlowCard = ({ item, index, kit, reduce }: { item: Plan; index: number; kit: ReturnType<typeof useKitMotion>; reduce: boolean }) => {
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || typeof window !== "undefined" && window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`);
    setGlow({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    setGlow((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.li
      initial={reduce ? false : "hide"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      className="h-full"
    >
      <motion.div
        variants={{
          hide: { clipPath: "inset(100% 0% 0% 0%)", opacity: 0, y: 30 },
          show: {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            y: 0,
            transition: { duration: kit.slow, ease: kit.ease, delay: index * 0.1 },
          },
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform,
          transition: "transform 0.18s ease-out, border-color 0.3s ease, box-shadow 0.3s ease",
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative flex h-full flex-col p-[clamp(1.5rem,2.2vw,2.25rem)] overflow-hidden [container-type:inline-size]",
          item.highlighted
            ? "chrome-elite-card shadow-[0_0_50px_rgba(255,255,255,0.18)]"
            : "chrome-card hover:border-white/40"
        )}
      >
        {/* Radial glow spotlight effect */}
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 rounded-[inherit] z-10"
          style={{
            opacity: glow.opacity,
            background: `radial-gradient(500px circle at ${glow.x}% ${glow.y}%, rgba(255, 255, 255, 0.2), transparent 45%)`,
          }}
        />

        {item.badge && (
          <div className="mb-4 self-start z-20">
            <span className="inline-block rounded-full bg-white text-black px-3.5 py-1 font-mono text-[0.7rem] uppercase font-bold tracking-widest shadow-[0_0_15px_rgba(255,255,255,0.5)]">
              {item.badge}
            </span>
          </div>
        )}

        <h3 className="text-balance text-[length:var(--text-h3)] font-extrabold leading-[1.1] [overflow-wrap:anywhere] text-white">{item.title}</h3>
        {item.description && <p className="mt-[1rem] text-[length:var(--text-body)] leading-[1.5] text-zinc-300">{item.description}</p>}
        
        <div className="mt-[clamp(2rem,3vw,3rem)]">
          <CountUpPrice price={item.price} reduce={reduce} />
          {item.period && <p className="mt-[0.75rem] whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.5] text-zinc-400">{item.period}</p>}
        </div>

        {item.specs && item.specs.length > 0 && (
          <ul className="mt-[clamp(1.75rem,2.5vw,2.5rem)] flex flex-col gap-[1.25rem] border-t border-white/15 pt-[1.5rem]">
            {item.specs.map((spec, s) => (
              <li key={s} className="flex flex-col gap-[0.25rem]">
                {spec.label ? (
                  <>
                    <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.5] text-zinc-400">{spec.label}</p>
                    <p className="text-[length:var(--text-body)] leading-[1.4] font-medium [overflow-wrap:anywhere] text-white">{spec.value}</p>
                  </>
                ) : (
                  <div className="flex items-center gap-3">
                    <svg className="size-4 shrink-0 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-[length:var(--text-body)] leading-[1.4] font-medium [overflow-wrap:anywhere] text-zinc-200">{spec.value}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}

        {item.button && (
          <div className="mt-auto pt-[clamp(2rem,3vw,2.5rem)] z-20">
            <a
              href={item.button.href}
              target={item.button.href.startsWith("http") ? "_blank" : undefined}
              rel={item.button.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={cn(
                "chrome-btn w-full justify-between !px-[1.25rem] !py-[1rem] flex items-center transition-all duration-300 font-mono text-xs uppercase font-bold tracking-wider rounded-md",
                item.highlighted ? "bg-white text-black hover:bg-zinc-200 border-white shadow-[0_0_20px_rgba(255,255,255,0.4)]" : "bg-zinc-900/80 text-white hover:bg-zinc-800"
              )}
            >
              <span className="font-bold">{item.button.text}</span>
              <svg aria-hidden="true" viewBox="0 0 12 12" className="size-[0.75rem] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
              </svg>
            </a>
          </div>
        )}
      </motion.div>
    </motion.li>
  );
};

const PricingScopeColumns = ({
  tag = "09 / Pricing",
  title = "INVEST IN YOURSELF",
  description = "Select the program tier that fits your goals, from core UGC training to elite private coaching.",
  items = [],
  ariaLabel,
  className,
}: PricingScopeColumnsProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: "some" });
  const words = title ? title.split(/\s+/) : [];
  const labelSteps = tag.length;

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Pricing"}
      className={cn("relative py-[var(--section-space)] text-foreground chrome-section-glow", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
        <div className="flex items-center gap-[0.875rem]">
          <motion.p
            initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true }}
            transition={{ duration: labelSteps * 0.02, ease: (t: number) => Math.ceil(t * labelSteps) / labelSteps }}
            className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.5]"
          >
            {tag}
          </motion.p>
        </div>

        <div className="mt-[1.75rem] lg:mt-[2.5rem]">
          <div className="flex min-w-0 flex-col gap-[1.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[3rem]">
            <h2 ref={headingRef} className="chrome-heading max-w-[12em] text-balance text-[length:var(--text-h2)] font-extrabold [overflow-wrap:anywhere]">
              {words.map((word, i) => (
                <Fragment key={i}>
                  <div className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      animate={headingInView || reduce ? { y: "0%" } : { y: "110%" }}
                      transition={{ duration: 0.72, ease: kit.ease, delay: i * 0.03 }}
                      className="inline-block"
                    >
                      {word}
                    </motion.div>
                  </div>
                  {i < words.length - 1 && " "}
                </Fragment>
              ))}
            </h2>
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
                className="max-w-[40rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
          </div>
        </div>

        <ul className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-[1.25rem] lg:grid-cols-2 lg:gap-[1.5rem]">
          {items.map((item, index) => (
            <TiltGlowCard key={item.title || index} item={item} index={index} kit={kit} reduce={reduce} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PricingScopeColumns;
