import { Fragment, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type LinkItem = { text: string; href: string };

type FinalCtaProps = {
  tag?: string;
  title?: string;
  description?: string;
  button?: { text: string; href: string };
  brand?: string;
  logoSrc?: string;
  links?: LinkItem[];
  disclaimer?: string;
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

export default function FinalCta({
  tag = "07 / JOIN UNDEFEATED",
  title = "STAY UNDEFEATED",
  description = "Join the community and start building your UGC income today.",
  button = { text: "JOIN THE DISCORD, FREE", href: "https://discord.gg/WxWZ4ugJj" },
  brand = "UNDEFEATED",
  logoSrc = "https://storage.googleapis.com/webild/users/user_3NUfg7rfaxlaC6J7tu8WQlrOSe0/uploaded-1798132429561-9zvugpr4.png",
  links = [
    { text: "Terms", href: "/terms" },
    { text: "Privacy", href: "/privacy" },
    { text: "Refunds", href: "/refunds" },
    { text: "Disclaimer", href: "/disclaimer" },
  ],
  disclaimer = "For educational purposes only. Results are not guaranteed.",
  copyright = "(c) 2026 Undefeated",
  ariaLabel,
  className,
}: FinalCtaProps) {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: "some" });
  const words = title ? title.split(/\s+/) : [];
  const labelSteps = tag.length;

  return (
    <section aria-label={ariaLabel ?? title ?? "Final CTA"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col items-center p-[1.375rem] text-center lg:p-[clamp(2.5rem,4vw,4.5rem)]">
        {tag && (
          <motion.p
            initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true }}
            transition={{ duration: labelSteps * 0.02, ease: (t: number) => Math.ceil(t * labelSteps) / labelSteps }}
            className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.5]"
          >
            {tag}
          </motion.p>
        )}

        <h2 ref={headingRef} className="chrome-heading mt-[1.75rem] text-balance text-[length:var(--text-h2)] font-extrabold [overflow-wrap:anywhere] lg:mt-[2.5rem]">
          {words.map((word, i) => (
            <Fragment key={i}>
              <div className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                <motion.div
                  initial={reduce ? false : { y: "110%" }}
                  animate={headingInView || reduce ? { y: "0%" } : { y: "110%" }}
                  transition={{ duration: 0.72, ease: kit.ease, delay: i * 0.025 }}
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
            className="mt-[1.25rem] max-w-[32rem] text-balance text-[length:var(--text-body-lg)] leading-[1.3] tracking-normal opacity-80"
          >
            {description}
          </motion.p>
        )}

        {button && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.slow, ease: kit.ease, delay: 0.3 }}
            className="mt-[2.25rem]"
          >
            <a
              href={button.href}
              target={button.href.startsWith("http") ? "_blank" : undefined}
              rel={button.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="chrome-btn group inline-flex items-center gap-[0.75rem] px-[2rem] py-[1.125rem] font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.2] font-semibold transition-all duration-300 hover:scale-[1.02] rounded-md"
            >
              <span>{button.text}</span>
              <svg aria-hidden="true" viewBox="0 0 12 12" className="size-[0.75rem] shrink-0 transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2.5 9.5l7-7M4 2.5h5.5V8" />
              </svg>
            </a>
          </motion.div>
        )}

        {/* FOOTER ELEMENTS */}
        <div className="mt-[clamp(3rem,5vw,5rem)] w-full border-t border-border/80 pt-[2rem] text-left">
          <div className="flex flex-col gap-[1.5rem] md:flex-row md:items-center md:justify-between">
            <div>
              <Link to="/">
                {logoSrc ? (
                  <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-8 w-auto object-contain" />
                ) : (
                  <span className="font-[family-name:var(--font-heading)] font-bold tracking-wider text-foreground">{brand}</span>
                )}
              </Link>
            </div>

            {links && links.length > 0 && (
              <ul className="grid grid-cols-2 gap-x-6 gap-y-1 md:flex md:flex-wrap md:gap-y-2 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-muted-foreground">
                {links.map((link, index) => {
                  const isInternal = link.href.startsWith("/");
                  const linkClass = "flex min-h-[44px] w-full items-center py-3 md:inline-flex md:w-auto min-[1024px]:min-h-0 min-[1024px]:py-0 hover:text-foreground transition-colors duration-200";
                  return (
                    <li key={index}>
                      {isInternal ? (
                        <Link to={link.href} className={linkClass}>
                          {link.text}
                        </Link>
                      ) : (
                        <a href={link.href} className={linkClass}>
                          {link.text}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="mt-[1.5rem] flex flex-col gap-2 border-t border-border/40 pt-[1.25rem] font-[family-name:var(--font-label)] text-[length:var(--text-label)] text-muted-foreground/80 md:flex-row md:items-center md:justify-between">
            {disclaimer && <p>{disclaimer}</p>}
            {copyright && <p>{copyright}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
