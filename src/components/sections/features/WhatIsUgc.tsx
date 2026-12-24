import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Users, Smartphone, Megaphone } from "lucide-react";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type WhatIsUgcPoint = {
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Users;
};

type WhatIsUgcProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: WhatIsUgcPoint[];
  ariaLabel?: string;
  className?: string;
};

const defaultPoints: WhatIsUgcPoint[] = [
  {
    title: "Brands pay for content, not followers",
    subtitle: "ZERO AUDIENCE REQUIRED",
    description: "Brands don't buy your social reach—they buy high-converting video assets to run on their official ad accounts.",
    icon: Users,
  },
  {
    title: "You film on your phone",
    subtitle: "NO GEAR NEEDED",
    description: "No expensive camera gear or studios required. Modern smartphones produce high-performing organic ad visuals.",
    icon: Smartphone,
  },
  {
    title: "Brands run your videos as ads",
    subtitle: "HIGH-DEMAND MARKET",
    description: "E-commerce brands spend thousands daily testing new ad hooks and pay creators monthly retainers for fresh content.",
    icon: Megaphone,
  },
];

export default function WhatIsUgc({
  tag = "02 / THE FOUNDATION",
  title = "WHAT IS UGC",
  description = "User-Generated Content is short-form video that brands pay creators to film, then run as paid advertising.",
  items = defaultPoints,
  ariaLabel,
  className,
}: WhatIsUgcProps) {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const words = title ? title.split(/\s+/) : [];
  const labelSteps = tag.length;

  return (
    <section aria-label={ariaLabel ?? title ?? "What is UGC"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
        {tag && (
          <motion.p
            initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true }}
            transition={{ duration: labelSteps * 0.02, ease: (t: number) => Math.ceil(t * labelSteps) / labelSteps }}
            className="self-start whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.5]"
          >
            {tag}
          </motion.p>
        )}

        <div className="mt-[1.75rem] flex flex-col gap-[1.5rem] lg:mt-[2.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[5rem]">
          <h2 className="min-w-0 text-balance text-[length:var(--text-h2)] [overflow-wrap:anywhere]">
            {words.map((word, i) => (
              <Fragment key={i}>
                <div className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                  <motion.div
                    initial={reduce ? false : { y: "110%" }}
                    whileInView={{ y: "0%" }}
                    viewport={{ once: true }}
                    transition={{ duration: kit.base, ease: kit.ease, delay: labelSteps * 0.02 + i * 0.04 }}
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
              className="max-w-[18rem] shrink-0 text-balance text-[length:var(--text-body-lg)] leading-[1.3] tracking-[-0.045em] opacity-80"
            >
              {description}
            </motion.p>
          )}
        </div>

        <ul className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-[0.75rem] lg:grid-cols-3 lg:gap-[1rem]">
          {items.map((item, i) => {
            const IconComponent = item.icon;
            return (
              <motion.li
                key={i}
                initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: kit.slow, ease: kit.ease, delay: i * 0.08 }}
                className="kit-card flex min-h-[15rem] flex-col justify-between gap-[2rem] p-[1.75rem] lg:min-h-[19rem]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.5] text-accent">
                    {item.subtitle}
                  </span>
                  <div className="flex size-9 items-center justify-center border border-border bg-background/50 text-foreground transition-colors group-hover:border-accent group-hover:text-accent">
                    <IconComponent className="size-4" />
                  </div>
                </div>

                <div className="flex flex-col gap-[0.75rem]">
                  <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.02] [overflow-wrap:anywhere]">
                    {item.title}
                  </h3>
                  <p className="max-w-[26rem] text-[length:var(--text-body)] leading-[1.5] tracking-[-0.025em] opacity-80">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
