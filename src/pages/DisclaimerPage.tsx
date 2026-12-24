import { Link } from "react-router-dom";
import FinalCta from "@/components/sections/contact/FinalCta";

export default function DisclaimerPage() {
  return (
    <div className="relative isolate min-h-svh pt-[clamp(7.5rem,16svh,10.5rem)] pb-[clamp(3rem,6svh,5rem)] text-foreground">
      <div className="mx-auto w-[var(--container)] px-4">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="kit-glass flex flex-col p-[clamp(1.5rem,3vw,3.5rem)]">
          <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground tracking-[var(--label-tracking)]">
            04 / LEGAL DOCUMENT
          </p>
          <h1 className="mt-4 text-balance font-[family-name:var(--font-heading)] text-[length:calc(var(--text-h1)*0.85)] font-bold leading-none tracking-[-0.04em] text-foreground">
            DISCLAIMER
          </h1>
          <p className="mt-4 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
            LAST UPDATED: DECEMBER 2026
          </p>

          <div className="mt-8 border-t border-border/80 pt-8 text-muted-foreground leading-relaxed max-w-3xl space-y-4">
            <p className="text-[length:var(--text-body-lg)] text-foreground">
              Official Educational & Financial Disclaimer for UNDEFEATED.
            </p>
            <p className="text-[length:var(--text-body)]">
              All content, programs, and materials provided by UNDEFEATED and UGC University are for educational and informational purposes only. Results vary based on individual effort and market conditions.
            </p>
            <p className="text-[length:var(--text-body)]">
              The full legal text for this disclaimer is currently being updated. Please check back shortly for complete details.
            </p>
          </div>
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
