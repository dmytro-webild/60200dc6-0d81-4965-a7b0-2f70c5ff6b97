import { Fragment, useEffect, useRef, useState, type ComponentType } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import { useKitMotion } from "@/components/kit/kitMotion";
import {
  Video,
  ShoppingBag,
  TrendingUp,
  Target,
  Share2,
  Brain,
  ArrowUpRight,
} from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}

export type TrackItem = {
  title: string;
  category: string;
  subtitle: string;
  description: string;
  tags: string[];
  icon: ComponentType<{ className?: string }>;
};

type SkillTracksSectionProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: TrackItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_TRACKS: TrackItem[] = [
  {
    title: "UGC",
    category: "TRACK 01",
    subtitle: "USER-GENERATED CONTENT",
    description: "Get paid by brands to film short-form videos on your phone with zero followers or audience.",
    tags: ["Brand Deals", "Zero Followers", "Retainer Income"],
    icon: Video,
  },
  {
    title: "E-COMMERCE",
    category: "TRACK 02",
    subtitle: "STORES & FULFILLMENT",
    description: "Build, launch, and scale high-converting online stores, private label brands, and automated offer pipelines.",
    tags: ["Shopify", "Product Research", "Paid Ads"],
    icon: ShoppingBag,
  },
  {
    title: "TRADING",
    category: "TRACK 03",
    subtitle: "MARKETS & RISK MANAGEMENT",
    description: "Master technical analysis, market structure, risk control, and daily execution strategies.",
    tags: ["Technical Analysis", "Risk Control", "Market Structure"],
    icon: TrendingUp,
  },
  {
    title: "SALES",
    category: "TRACK 04",
    subtitle: "HIGH-TICKET CLOSING",
    description: "Learn high-ticket closing, outreach scripts, client acquisition, and high-value deal structuring.",
    tags: ["High-Ticket Closing", "Cold Outreach", "Deal Structuring"],
    icon: Target,
  },
  {
    title: "SOCIAL MEDIA & CONTENT",
    category: "TRACK 05",
    subtitle: "AUDIENCE & MEDIA CREATION",
    description: "Grow multi-platform personal brands, command algorithm feeds, and produce viral short-form clips and copy.",
    tags: ["Algorithm Growth", "Personal Branding", "Video Editing", "Copywriting"],
    icon: Share2,
  },
  {
    title: "MINDSET",
    category: "TRACK 06",
    subtitle: "DISCIPLINE & EXECUTION",
    description: "Develop ruthless consistency, mental fortitude, peak focus, and the habits required to stay in the game.",
    tags: ["Iron Discipline", "Peak Focus", "Wealth Psychology"],
    icon: Brain,
  },
];

function Header({
  tag,
  title,
  description,
  reduce,
}: {
  tag: string;
  title: string;
  description?: string;
  reduce: boolean;
}) {
  const kit = useKitMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: "some" });
  const words = title.trim().split(/\s+/).filter(Boolean);
  const steps = tag.length;

  return (
    <div className="flex flex-col gap-[1.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--gap)]">
      <div className="flex min-w-0 flex-col gap-[1.25rem]">
        {tag && (
          <motion.p
            initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true }}
            transition={{ duration: steps * 0.02, ease: "linear" }}
            className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.5]"
          >
            {tag}
          </motion.p>
        )}
        <h2 ref={headingRef} className="chrome-heading max-w-[14em] text-balance text-[length:var(--text-h2)] leading-none tracking-[-0.045em] font-extrabold">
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
      </div>
      {description && (
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.slow, ease: kit.ease, delay: 0.2 }}
          className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

function TrackCard({
  item,
  index,
  total,
  reduce,
  isDesktop,
}: {
  item: TrackItem;
  index: number;
  total: number;
  reduce: boolean;
  isDesktop: boolean;
}) {
  const kit = useKitMotion();
  const IconComponent = item.icon;

  return (
    <article
      className={cn(
        isDesktop
          ? "h-[clamp(24.5rem,calc(100svh-21.5rem),31rem)] w-[32vw] max-w-[32rem] px-[0.5rem]"
          : "h-auto md:h-full w-full min-w-0"
      )}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: kit.slow, ease: kit.ease, delay: isDesktop ? index * 0.06 : 0 }}
        className={cn(
          "group relative chrome-card flex w-full flex-col overflow-hidden transition-all duration-300 hover:border-white/40",
          isDesktop
            ? "h-full justify-between p-[clamp(1.25rem,2vw,2.25rem)]"
            : "h-auto md:h-full gap-5 p-5 sm:p-6"
        )}
      >
        {/* Top Header: Badge & Icon */}
        <div className="flex items-start justify-between gap-3 font-mono text-[length:var(--text-label)] uppercase leading-[1.5]">
          <span className="min-w-0 border border-border/80 bg-foreground/5 px-3 py-1 font-mono text-[length:var(--text-label)] tracking-wider text-muted-foreground">
            {item.category} ({String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")})
          </span>
          <div className="flex size-10 shrink-0 items-center justify-center border border-border/80 bg-foreground/5 text-foreground transition-transform duration-300 group-hover:scale-110 group-hover:border-foreground/40">
            <IconComponent className="size-5" />
          </div>
        </div>

        {/* Center: Title & Subtitle */}
        <div className={cn(isDesktop ? "my-auto py-3" : "py-1")}>
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            {item.subtitle}
          </p>
          <h3
            className={cn(
              "mt-2 text-balance font-bold leading-[1.05] tracking-[var(--heading-tracking)] text-foreground",
              isDesktop && item.title.includes("-")
                ? "whitespace-nowrap text-[clamp(1.5rem,2.65vw,2.75rem)]"
                : "text-[clamp(1.75rem,3.2vw,3rem)]"
            )}
          >
            {item.title}
          </h3>
          <p className={cn("text-[length:var(--text-body)] leading-[1.5] text-muted-foreground", isDesktop ? "mt-3" : "mt-4")}>
            {item.description}
          </p>
        </div>

        {/* Bottom Tags */}
        <div className={cn("flex flex-wrap items-center gap-2 border-t border-border/80 pt-3.5", !isDesktop && "md:mt-auto")}>
          {item.tags.map((tag, t) => (
            <span
              key={t}
              className="border border-border/80 bg-foreground/5 px-2.5 py-1 font-mono text-[length:var(--text-label)] uppercase text-foreground/80"
            >
              {tag}
            </span>
          ))}
          <div className="ml-auto flex items-center gap-1 text-muted-foreground transition-colors group-hover:text-foreground">
            <ArrowUpRight className="size-4" />
          </div>
        </div>
      </motion.div>
    </article>
  );
}

export default function SkillTracksSection({
  tag = "02 / COMMUNITY TRACKS",
  title = "EVERY WAY TO WIN ONLINE",
  description = "Learn every business model making money online. Connect with community members executing these exact tracks every day.",
  items = DEFAULT_TRACKS,
  ariaLabel,
  className,
}: SkillTracksSectionProps) {
  const reduce = useReducedMotion() ?? false;
  const isDesktop = useIsDesktop();
  const header = <Header tag={tag} title={title} description={description} reduce={reduce} />;

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-x-clip text-foreground py-[var(--section-space)]", className)}
    >
      {isDesktop ? (
        <HorizontalScrollSection
          compact
          progress={true}
          header={header}
          headerClassName="w-[var(--container)] max-w-none px-0"
          trackClassName="gap-4 px-4 md:gap-6"
          progressClassName="w-[var(--container)] px-0"
          className="py-0"
        >
          {items.map((item, index) => (
            <TrackCard
              key={item.title}
              item={item}
              index={index}
              total={items.length}
              reduce={reduce}
              isDesktop={true}
            />
          ))}
        </HorizontalScrollSection>
      ) : (
        <div className="mx-auto w-[var(--container)]">
          {header}
          <div className="mt-8 grid grid-cols-1 items-start gap-4 md:mt-10 md:grid-cols-2 md:items-stretch">
            {items.map((item, index) => (
              <TrackCard
                key={item.title}
                item={item}
                index={index}
                total={items.length}
                reduce={reduce}
                isDesktop={false}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
