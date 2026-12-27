import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Question = { title: string; description: string };

type FaqHairlineIndexProps = {
  tag?: string;
  title?: string;
  items?: Question[];
  ariaLabel?: string;
  className?: string;
};

const FaqHairlineIndex = ({
  tag = "10 / Questions",
  title = "Before we start.",
  items = [
    { title: "What is UNDEFEATED?", description: "UNDEFEATED is a community for people making money online across UGC, e-commerce, trading, sales, social media and content." },
    { title: "Do you work with early stage teams?", description: "Yes. Some of our best work started before the company had a name. We scale the scope to the stage you are at." },
    { title: "Who will we work with day to day?", description: "A small senior team: one strategist, one designer and one developer, with a single lead who owns the timeline." },
    { title: "Can we edit the website ourselves?", description: "Every site ships on a CMS your team can use without us, with a short handover session and written notes." },
    { title: "Do you work outside Copenhagen?", description: "Most of our clients are elsewhere in Europe and the US. We work remotely and meet in person for the kickoff when it helps." },
  ],
  ariaLabel,
  className,
}: FaqHairlineIndexProps) => {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: "some" });
  const id = useId();
  const typing = (tag?.length ?? 0) * 0.02;
  const words = title.split(" ");

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass mx-auto grid w-[var(--container)] gap-8 p-[1.375rem] md:grid-cols-12 md:gap-10 lg:gap-12 lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <div className="flex flex-col md:col-span-4 shrink-0 min-w-0 pr-2 lg:pr-4">
          {tag && (
            <div className="flex flex-wrap items-center gap-x-[14px] gap-y-1 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)]">
              <motion.p
                initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: typing, ease: "linear" }}
                className="whitespace-nowrap"
              >
                {tag}
              </motion.p>
            </div>
          )}
          <motion.h2
            ref={headingRef}
            aria-label={title}
            initial={reduce ? false : "hidden"}
            animate={headingInView || reduce ? "show" : "hidden"}
            transition={{ staggerChildren: 0.03, delayChildren: 0 }}
            className="chrome-heading mt-4 font-[family-name:var(--font-heading)] text-lg sm:text-xl lg:text-2xl font-extrabold leading-snug tracking-tight uppercase lg:mt-6 max-w-full break-words"
          >
            {words.map((word, index) => (
              <div key={index} aria-hidden="true" className={cn("-mb-[0.15em] block overflow-hidden pb-[0.15em] align-top", index < words.length - 1 && "mb-1")}>
                <motion.div variants={{ hidden: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: 0.72, ease }} className="inline-block">
                  {word}
                </motion.div>
              </div>
            ))}
          </motion.h2>
        </div>
        <ul className="self-start border-t border-foreground/15 md:col-span-8 min-w-0 w-full">
          {items.map((item, index) => {
            const isOpen = open === index;
            return (
              <li key={index} className="border-b border-foreground/15">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="grid w-full grid-cols-[2rem_1fr_auto] sm:grid-cols-[2.5rem_1fr_auto] lg:grid-cols-[3.5rem_1fr_auto] items-start gap-x-4 py-6 lg:py-7 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/40 cursor-pointer"
                >
                  <p className="pt-0.5 font-mono text-[length:var(--text-label)] leading-snug text-muted-foreground">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="min-w-0 text-balance text-[clamp(1.0625rem,5.5vw,1.25rem)] sm:text-[length:var(--text-h3)] leading-snug tracking-[-0.03em] [overflow-wrap:break-word] pr-2">{item.title}</h3>
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1 size-4 sm:size-5 shrink-0 self-start text-foreground/80" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M1 8h14" />
                    <path d="M8 1v14" className={cn("origin-center transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]", isOpen && "scale-y-0")} />
                  </svg>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${id}-${index}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: base, ease }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 pb-7 lg:pb-8 pl-[3rem] sm:pl-[3.5rem] lg:pl-[4.5rem] pr-4">
                        <p className="max-w-2xl text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FaqHairlineIndex;
