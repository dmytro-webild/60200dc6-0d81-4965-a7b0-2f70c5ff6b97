import { Fragment } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import FinalCta from "@/components/sections/contact/FinalCta";

export default function TermsPage() {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();

  const titleWords = ["TERMS", "OF", "SERVICE"];
  const tagText = "01 / LEGAL DOCUMENT";
  const tagSteps = tagText.length;

  return (
    <div className="relative isolate min-h-svh pt-[clamp(7.5rem,15svh,10.5rem)] pb-[clamp(3rem,6svh,5rem)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: kit.base, ease: kit.ease }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground hover:text-foreground transition-colors group"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
            <span>Back to Home</span>
          </Link>
        </motion.div>

        <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2.5rem,4vw,4.5rem)]">
          <motion.p
            initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: tagSteps * 0.02, ease: (t: number) => Math.ceil(t * tagSteps) / tagSteps }}
            className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground tracking-[var(--label-tracking)] leading-[1.5]"
          >
            {tagText}
          </motion.p>

          <h1 className="mt-4 text-balance font-[family-name:var(--font-heading)] text-[length:calc(var(--text-h1)*0.75)] sm:text-[length:calc(var(--text-h1)*0.85)] font-bold leading-none tracking-[-0.04em] uppercase text-foreground">
            {titleWords.map((word, i) => (
              <Fragment key={i}>
                <div className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                  <motion.div
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: kit.slow, ease: kit.ease, delay: i * 0.05 }}
                    className="inline-block"
                  >
                    {word}
                  </motion.div>
                </div>
                {i < titleWords.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
            className="mt-4 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground tracking-[var(--label-tracking)]"
          >
            Effective December 12, 2026
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: kit.slow, ease: kit.ease, delay: 0.25 }}
            className="mt-8 border-t border-foreground/15 pt-8 text-muted-foreground leading-relaxed max-w-4xl space-y-8"
          >
            <div className="space-y-4">
              <p className="text-[length:var(--text-body-lg)] text-foreground font-medium leading-snug">
                These Terms of Service (&quot;Terms&quot;) are an agreement between you and Undefeated (&quot;Undefeated,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). They cover your use of theundefeated.co, our pages at join.theundefeated.co, our Discord servers (including Undefeated, UGC University and Traders University), our Discord bots, and everything we sell or give away, including memberships, coaching, courses, guides, webinars, trade signals and market news (together, the &quot;Services&quot;).
              </p>
              <p className="text-[length:var(--text-body)]">
                By using the Services, buying anything from us, or joining one of our communities, you agree to these Terms, our{" "}
                <Link to="/privacy" className="text-foreground underline underline-offset-4 hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
                , our{" "}
                <Link to="/refunds" className="text-foreground underline underline-offset-4 hover:text-accent transition-colors">
                  Refund Policy
                </Link>{" "}
                and our{" "}
                <Link to="/disclaimer" className="text-foreground underline underline-offset-4 hover:text-accent transition-colors">
                  Earnings &amp; Trading Disclaimer
                </Link>
                .
              </p>
              <p className="text-[length:var(--text-body)] font-medium text-foreground/90">
                If you don&apos;t agree, don&apos;t use the Services.
              </p>
            </div>

            <section className="space-y-3 pt-6 border-t border-foreground/10">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">01</span>
                <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] uppercase text-foreground tracking-tight">
                  1. Who can use the Services
                </h2>
              </div>
              <p className="text-[length:var(--text-body)] pl-0 sm:pl-7">
                You must be at least 18 years old to buy anything from us, to join coaching, or to use our trading content. If you&apos;re under 18, you may only use our free community with a parent or guardian&apos;s permission and as allowed by Discord&apos;s own age rules. You agree that the information you give us is true and that you&apos;ll keep it up to date.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-foreground/10">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">02</span>
                <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] uppercase text-foreground tracking-tight">
                  2. What we offer
                </h2>
              </div>
              <p className="text-[length:var(--text-body)] pl-0 sm:pl-7">
                We provide education and community. That includes free and paid Discord communities, private and group coaching, digital guides and courses, live and recorded webinars, automated trade alerts and market news, and related tools. We may add, change or remove any part of the Services at any time. Specific products may come with extra terms shown at checkout or in a written agreement. If those terms conflict with these, the product terms win for that product.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-foreground/10">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">03</span>
                <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] uppercase text-foreground tracking-tight">
                  3. Education only, no guarantees
                </h2>
              </div>
              <p className="text-[length:var(--text-body)] pl-0 sm:pl-7">
                Everything we provide is for educational and informational purposes only. We are not financial advisors, investment advisors, brokers, attorneys or accountants, and nothing we provide is financial, investment, legal or tax advice. We do not guarantee any income, results, brand deals, followers, trading profits or outcomes. Your results depend on your own effort, skill, decisions, market conditions and other factors outside our control. See our{" "}
                <Link to="/disclaimer" className="text-foreground underline underline-offset-4 hover:text-accent transition-colors">
                  Earnings &amp; Trading Disclaimer
                </Link>{" "}
                for the full details.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-foreground/10">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">04</span>
                <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] uppercase text-foreground tracking-tight">
                  4. Accounts and access
                </h2>
              </div>
              <p className="text-[length:var(--text-body)] pl-0 sm:pl-7">
                Some Services are delivered through third-party platforms such as Discord, Whop, GoHighLevel, Google Meet and Stripe. You&apos;re responsible for your accounts on those platforms and for following their terms. Access you buy is personal to you. Don&apos;t share your login, invite links, private channels or purchased content with anyone. We may remove access that&apos;s being shared.
              </p>
            </section>

            <section className="space-y-3 pt-6 border-t border-foreground/10">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">05</span>
                <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] uppercase text-foreground tracking-tight">
                  5. Payments, renewals and cancellations
                </h2>
              </div>
              <div className="space-y-3 pl-0 sm:pl-7">
                <p className="text-[length:var(--text-body)]">
                  Prices are listed in U.S. dollars and are shown at checkout. Payments are processed by our payment providers (such as Whop or Stripe). We don&apos;t store your full card number.
                </p>
                <p className="text-[length:var(--text-body)]">
                  Subscriptions renew automatically at the end of each billing period until you cancel. You can cancel anytime from your Whop account (or by{" "}
                  <a
                    href="mailto:caleb@theundefeated.co"
                    className="text-foreground underline underline-offset-4 hover:text-accent transition-colors font-medium"
                  >
                    emailing us
                  </a>
                  ). Cancellation stops future charges; your access continues until the end of the period you already paid for.
                </p>
              </div>
            </section>
          </motion.div>
        </div>
      </div>

      <FinalCta
        tag="UNDEFEATED / LEGAL"
        title="JOIN THE UNDEFEATED COMMUNITY TODAY"
        description="Connect with members building real income streams online."
        button={{ text: "JOIN THE DISCORD, FREE", href: "https://discord.gg/WxWZ4ugJj" }}
      />
    </div>
  );
}
