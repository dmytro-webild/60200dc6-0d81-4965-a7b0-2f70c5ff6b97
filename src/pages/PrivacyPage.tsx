import { Link } from "react-router-dom";
import FinalCta from "@/components/sections/contact/FinalCta";

export default function PrivacyPage() {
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
            02 / LEGAL DOCUMENT
          </p>
          <h1 className="mt-4 text-balance font-[family-name:var(--font-heading)] text-[length:calc(var(--text-h1)*0.85)] font-bold leading-none tracking-[-0.04em] text-foreground">
            Privacy Policy
          </h1>
          <p className="mt-4 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
            Effective December 12, 2026
          </p>

          <div className="mt-8 border-t border-border/80 pt-8 text-muted-foreground leading-relaxed max-w-3xl space-y-6">
            <p className="text-[length:var(--text-body-lg)] text-foreground font-medium">
              This Privacy Policy explains what information Undefeated (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, how we use it, and the choices you have. It covers theundefeated.co, join.theundefeated.co, our Discord servers and bots, our coaching and calls, and our email and text messages (the &quot;Services&quot;).
            </p>

            <section className="space-y-4">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                1. Information we collect
              </h2>

              <div className="space-y-2">
                <h3 className="text-[length:var(--text-body-lg)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                  Information you give us
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-[length:var(--text-body)]">
                  <li>
                    Contact details, such as your name, email address and phone number, when you fill out a form, apply for coaching, book a call, claim a free resource or buy something.
                  </li>
                  <li>
                    Application answers, such as your experience level, goals and how much time you can commit.
                  </li>
                  <li>
                    Messages and content you send us or post in our communities.
                  </li>
                  <li>
                    Purchase information, such as what you bought and when. Payments are handled by our payment providers (such as Whop or Stripe). We don&apos;t receive or store your full card number.
                  </li>
                </ul>
              </div>

              <div className="space-y-2 pt-2">
                <h3 className="text-[length:var(--text-body-lg)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                  Information from Discord and our bots
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-[length:var(--text-body)]">
                  <li>
                    Your Discord username, user ID, avatar and server roles, including the interests you pick during onboarding (for example, trading or UGC).
                  </li>
                  <li>
                    The email and first name you enter if you claim our free starter pack through our bot.
                  </li>
                  <li>
                    Basic activity needed to run the server, such as joins, role changes and moderation records.
                  </li>
                </ul>
              </div>

              <div className="space-y-2 pt-2">
                <h3 className="text-[length:var(--text-body-lg)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                  Information collected automatically
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-[length:var(--text-body)]">
                  <li>
                    Device and usage data, such as browser type, pages visited, referring links and approximate location based on IP address.
                  </li>
                  <li>
                    Cookies, pixels and similar tools used by our website and funnel tools (such as GoHighLevel) and, if enabled, advertising and analytics partners (such as Meta or Google), to understand traffic and measure ads.
                  </li>
                </ul>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                2. How we use your information
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[length:var(--text-body)]">
                <li>
                  To provide the Services, including giving you access, running coaching calls and delivering what you bought or requested.
                </li>
                <li>To review coaching applications and schedule calls.</li>
                <li>
                  To send you emails and, if you agree, text messages about our programs, events, offers and updates.
                </li>
                <li>
                  To personalize what you see, such as sending guides that match your interests.
                </li>
                <li>To provide support and respond to you.</li>
                <li>
                  To keep our communities safe, enforce our Terms and prevent fraud.
                </li>
                <li>To improve our content, website and marketing.</li>
                <li>To meet legal, tax and accounting obligations.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                3. Text messages (SMS)
              </h2>
              <p className="text-[length:var(--text-body)]">
                If you give us your phone number and agree to receive texts, you consent to receive marketing and informational text messages from Undefeated, which may be sent using automated technology.
              </p>
              <p className="text-[length:var(--text-body)]">
                Consent is not a condition of purchase.
              </p>
              <p className="text-[length:var(--text-body)]">
                Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe at any time, or HELP for help.
              </p>
              <p className="text-[length:var(--text-body)]">
                We do not sell, rent or share your mobile number or text messaging consent with third parties or affiliates for their own marketing purposes.
              </p>
              <p className="text-[length:var(--text-body)]">
                Mobile information is shared only with the service providers that help us send messages.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                4. Email
              </h2>
              <p className="text-[length:var(--text-body)]">
                You can unsubscribe from marketing emails at any time using the link at the bottom of any email. We may still send you messages about your purchases or account.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-[length:var(--text-h3)] font-bold font-[family-name:var(--font-heading)] text-foreground tracking-tight">
                5. How we share information
              </h2>
              <p className="text-[length:var(--text-body)]">
                We don&apos;t sell your personal information. We share it only:
              </p>
            </section>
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
