import { Link } from "react-router-dom";
import FinalCta from "@/components/sections/contact/FinalCta";

export default function RefundsPage() {
  return (
    <div className="relative isolate min-h-svh pt-[clamp(7.5rem,16svh,10.5rem)] pb-[clamp(3rem,6svh,5rem)] text-foreground">
      <div className="mx-auto w-[var(--container)] px-4">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 py-3 min-[1024px]:min-h-0 min-[1024px]:py-0 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="kit-glass flex flex-col p-[clamp(1.5rem,3vw,3.5rem)]">
          <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground tracking-[var(--label-tracking)]">
            03 / LEGAL DOCUMENT
          </p>
          <h1 className="mt-4 text-balance font-[family-name:var(--font-heading)] text-[length:calc(var(--text-h1)*0.85)] font-bold leading-none tracking-[-0.04em] text-foreground">
            Refund Policy
          </h1>
          <p className="mt-4 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
            Effective December 12, 2026
          </p>

          <div className="mt-8 border-t border-border/80 pt-8 text-muted-foreground leading-relaxed max-w-3xl space-y-6">
            <p className="text-[length:var(--text-body-lg)] text-foreground font-medium">
              We want you to know exactly what you&apos;re buying before you buy it. Please read this Refund Policy before purchasing. It&apos;s part of our Terms of Service.
            </p>

            <section className="space-y-2">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                Digital products
              </h2>
              <p className="text-[length:var(--text-body)]">
                Guides, courses, templates and other digital products (such as the UGC University Quick Start Guide) are delivered instantly after purchase. Because they can&apos;t be returned, all sales of digital products are final and non-refundable, except where the law requires otherwise.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                Memberships and subscriptions
              </h2>
              <p className="text-[length:var(--text-body)]">
                You can cancel a subscription at any time from your Whop account, or by emailing us. Canceling stops future renewals, and you keep access until the end of the period you already paid for.
              </p>
              <p className="text-[length:var(--text-body)]">
                We don&apos;t give refunds or credits for partial billing periods or for periods you didn&apos;t use.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                Coaching
              </h2>
              <p className="text-[length:var(--text-body)]">
                Coaching reserves your coach&apos;s time and gives you access to private resources as soon as you join. Because of that, coaching purchases are non-refundable once your access has been granted or your first call has been scheduled, unless a different refund term is written into your coaching agreement or shown on the checkout page at the time you buy. If you&apos;re on a payment plan, you&apos;re responsible for completing all payments.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                Duplicate charges and errors
              </h2>
              <p className="text-[length:var(--text-body)]">
                If you were charged twice or charged by mistake, email us within 14 days and we&apos;ll fix it.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                Removal for breaking the rules
              </h2>
              <p className="text-[length:var(--text-body)]">
                If you&apos;re removed from a community or program for breaking our Terms or community rules, you won&apos;t receive a refund.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                Chargebacks
              </h2>
              <p className="text-[length:var(--text-body)]">
                Please contact us before filing a chargeback or payment dispute. Most problems can be solved quickly by email. If a chargeback is filed, we may pause your access while it&apos;s reviewed, and we&apos;ll share our purchase and access records with the payment provider.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                How to reach us
              </h2>
              <p className="text-[length:var(--text-body)]">
                Email{" "}
                <a
                  href="mailto:caleb@theundefeated.co"
                  className="text-foreground underline underline-offset-4 hover:text-muted-foreground transition-colors"
                >
                  caleb@theundefeated.co
                </a>{" "}
                with your name, the email you purchased with and what you bought. We&apos;ll reply as soon as we can.
              </p>
            </section>
          </div>
        </div>
      </div>

      <FinalCta
        tag="UNDEFEATED / LEGAL"
        title="JOIN THE UNDEFEATED COMMUNITY TODAY"
        description="Connect with members building real income streams online."
        button={{ text: "JOIN THE DISCORD, FREE", href: "https://discord.gg/3gCYhcDY6D" }}
      />
    </div>
  );
}
