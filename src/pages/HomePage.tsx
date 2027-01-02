import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import SkillTracksSection from "@/components/sections/features/SkillTracksSection";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import FinalCta from "@/components/sections/contact/FinalCta";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import CrossedTextBands from "@/components/sections/CrossedTextBands";
import CustomChromeCursor from "@/components/ui/CustomChromeCursor";

export default function HomePage() {
  return (
    <>
      {/* Desktop Custom Chrome Cursor */}
      <CustomChromeCursor />

      {/* Background grain noise overlay */}
      <div className="pointer-events-none fixed inset-0 z-[40] bg-grain-overlay opacity-30 mix-blend-overlay" />

      <LoaderWordmarkHandoff brand="UNDEFEATED" />

      {/* 1. HERO */}
      <div
        id="hero"
        data-webild-section="HeroShapeSplit"
        data-webild-section-id="HeroShapeSplit-1"
        data-section="hero"
        className="relative z-[45] overflow-hidden"
      >
        <HeroShapeSplit
          tag="JOIN THE UNDEFEATED COMMUNITY TODAY"
          title="STAY UNDEFEATED"
          description="A community for people making money online, every way it can be made. Learn from members already doing it, and build the mindset to stay in the game."
          primaryButton={{
            text: "JOIN THE DISCORD, FREE",
            href: "https://discord.gg/3gCYhcDY6D",
          }}
          secondaryButton={{
            text: "EXPLORE UGC UNIVERSITY",
            href: "#ugc-university",
          }}
          scrollLabel="SCROLL TO DISCOVER"
          align="left"
          introDelay={0}
        />

        {/* 3D Chrome uD Logo Model - Flow block below buttons (<1024px), Hero overlay (>=1024px) */}
        <ModelStage
          src="https://storage.googleapis.com/webild/users/user_3NUfg7rfaxlaC6J7tu8WQlrOSe0/models/179061d8-ca04-4e3e-a796-4d7c98847442.glb"
          fixed={{
            x: 0.72,
            y: 0.5,
            scale: 0.65,
            md: {
              x: 0.5,
              y: 0.5,
              scale: 0.8,
            },
            sm: {
              x: 0.5,
              y: 0.5,
              scale: 0.8,
            },
            scroll: {
              rotate: 360,
              tilt: 12,
              scale: -0.15,
              x: 0,
            },
          }}
          autoRotate={3.5}
          dpr={{
            lg: 1.5,
            sm: 1.25,
          }}
        />
      </div>

      {/* 2. SKILL / MONEY & MINDSET TRACKS (Horizontal Scroll Tracks) */}
      <div
        id="tracks"
        data-webild-section="SkillTracksSection"
        data-webild-section-id="SkillTracksSection-1"
        data-section="tracks"
        className="relative z-[45] chrome-section-glow"
      >
        <SkillTracksSection
          tag="02 / COMMUNITY TRACKS"
          title="EVERY WAY TO WIN ONLINE"
          description="Learn every business model making money online. Connect with community members executing these exact tracks every day."
        />
      </div>

      {/* CROSSED SCROLLING CHROME TEXT BANDS */}
      <CrossedTextBands />

      {/* 3. WHAT WE DO */}
      <div
        id="what-we-do"
        data-webild-section="ProcessBentoPanels"
        data-webild-section-id="ProcessBentoPanels-1"
        data-section="what-we-do"
        className="relative z-[45] chrome-section-glow"
      >
        <ProcessBentoPanels
          tag="03 / WHAT WE DO"
          title="WHAT WE DO"
          description="Three principles that keep UNDEFEATED members consistently winning online."
          items={[
            {
              title: "01 Learn it",
              description:
                "Access battle-tested blueprints, video modules, and live insights across every online business model.",
            },
            {
              title: "02 Share it",
              description:
                "Exchange winning tactics, active brand deals, market setups, and strategies inside our private community.",
            },
            {
              title: "03 Stay in it",
              description:
                "Build ironclad mental discipline, long-term accountability, and the mindset required to stay undefeated.",
            },
          ]}
        />
      </div>

      {/* 4. UGC UNIVERSITY (Program inside Undefeated) */}
      <div
        id="ugc-university"
        data-webild-section="UgcUniversitySection"
        data-webild-section-id="UgcUniversitySection-1"
        data-section="ugc-university"
        className="relative z-[45] overflow-x-clip py-[var(--section-space)] chrome-section-glow"
      >
        <div className="mx-auto w-[var(--container)]">
          {/* UGC University Banner Intro */}
          <div className="kit-glass flex flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
            <span className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
              04 / FEATURED PROGRAM
            </span>
            <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="min-w-0">
                <h2 className="chrome-heading text-[min(9.5vw,40px)] md:text-[length:var(--text-h2)] font-extrabold tracking-[-0.045em] md:tracking-tight leading-[1.05]">
                  UGC <br className="md:hidden" />UNIVERSITY
                </h2>
                <p className="mt-2 text-[length:var(--text-body-lg)] font-medium text-foreground/90">
                  Get paid by brands to make content, even with zero followers.
                </p>
              </div>
              <p className="max-w-[28rem] text-[length:var(--text-body)] text-muted-foreground">
                One of UNDEFEATED&apos;s flagship specialized training programs. Learn to film high-converting UGC videos using just your smartphone.
              </p>
            </div>

            {/* UGC Method: Position / Produce / Pitch */}
            <div className="mt-10 border-t border-border/80 pt-8">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                THE UGC METHOD
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="chrome-card flex flex-col p-6">
                  <span className="font-mono text-[0.75rem] font-bold text-foreground">01</span>
                  <h3 className="mt-2 text-[length:var(--text-h3)] font-extrabold text-white">Position</h3>
                  <p className="mt-2 text-[length:var(--text-body)] text-muted-foreground">
                    Pick a high-value niche brands already spend on.
                  </p>
                </div>
                <div className="chrome-card flex flex-col p-6">
                  <span className="font-mono text-[0.75rem] font-bold text-foreground">02</span>
                  <h3 className="mt-2 text-[length:var(--text-h3)] font-extrabold text-white">Produce</h3>
                  <p className="mt-2 text-[length:var(--text-body)] text-muted-foreground">
                    Recreate proven formats that land deals, and post at volume.
                  </p>
                </div>
                <div className="chrome-card flex flex-col p-6">
                  <span className="font-mono text-[0.75rem] font-bold text-foreground">03</span>
                  <h3 className="mt-2 text-[length:var(--text-h3)] font-extrabold text-white">Pitch</h3>
                  <p className="mt-2 text-[length:var(--text-body)] text-muted-foreground">
                    Go straight to brands and close.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4b. PRICING TIERS */}
      <div
        id="pricing"
        data-webild-section="PricingScopeColumns"
        data-webild-section-id="PricingScopeColumns-1"
        data-section="pricing"
        className="relative z-[45]"
      >
        <PricingScopeColumns
          tag="05 / UGC UNIVERSITY PRICING"
          title="INVEST IN YOURSELF"
          description="Select the program tier that fits your goals, from core UGC training to elite private coaching."
          items={[
            {
              title: "Essentials",
              description: "Full course, 3 live group calls every week, the open campaign board and the private Discord.",
              price: "$1,000",
              period: "One-time payment",
              specs: [
                {
                  value: "Full course access",
                },
                {
                  value: "3 live group calls every week",
                },
                {
                  value: "Open campaign board",
                },
                {
                  value: "Private Discord community",
                },
              ],
              button: {
                text: "GET ESSENTIALS",
                href: "https://whop.com/theofficialundefeated/ugc-university-essentials/",
              },
            },
            {
              title: "Elite",
              description: "Everything in Essentials, plus 1-on-1 calls with Caleb and his personal number.",
              price: "$2,500",
              period: "One-time payment",
              badge: "MOST COMPLETE",
              highlighted: true,
              specs: [
                {
                  value: "Everything in Essentials",
                },
                {
                  value: "1-on-1 calls with Caleb",
                },
                {
                  value: "Caleb's personal number for direct support",
                },
              ],
              button: {
                text: "BOOK A CALL",
                href: "https://join.theundefeated.co/ugc-coaching",
              },
            },
          ]}
        />
      </div>

      {/* 5. FAQ */}
      <div
        id="faq"
        data-webild-section="FaqHairlineIndex"
        data-webild-section-id="FaqHairlineIndex-1"
        data-section="faq"
        className="relative z-[45]"
      >
        <FaqHairlineIndex
          tag="06 / QUESTIONS"
          title="FREQUENTLY ASKED"
          items={[
            {
              title: "What is UNDEFEATED?",
              description:
                "UNDEFEATED is a community for people making money online across UGC, e-commerce, trading, sales, social media and content.",
            },
            {
              title: "Is the Discord community free?",
              description:
                "Yes, the main UNDEFEATED Discord community is free to join.",
            },
            {
              title: "What is UGC University?",
              description:
                "UGC University is a specialized program within UNDEFEATED teaching creators how to film high-converting videos and land paid brand deals with zero followers.",
            },
            {
              title: "Do I need followers for UGC?",
              description:
                "No. Brands pay for content to run as ads on their own accounts, so your follower count doesn't matter.",
            },
            {
              title: "Do I need expensive camera gear?",
              description:
                "No. A modern smartphone is all you need to start making client-ready ads.",
            },
          ]}
        />
      </div>

      {/* 6. FINAL CTA & FOOTER */}
      <div
        id="final-cta"
        data-webild-section="FinalCta"
        data-webild-section-id="FinalCta-1"
        data-section="final-cta"
        className="relative z-[45]"
      >
        <FinalCta
          tag="07 / JOIN UNDEFEATED"
          title="THE DISCORD IS OPEN"
          description="JOIN THE UNDEFEATED COMMUNITY TODAY"
          button={{
            text: "JOIN THE DISCORD, FREE",
            href: "https://discord.gg/3gCYhcDY6D",
          }}
        />
      </div>
    </>
  );
}
