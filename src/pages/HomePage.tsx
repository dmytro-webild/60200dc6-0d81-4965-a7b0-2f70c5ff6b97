import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import WhatIsUgc from "@/components/sections/features/WhatIsUgc";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import WhatsInside from "@/components/sections/features/WhatsInside";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import FinalCta from "@/components/sections/contact/FinalCta";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import UndefeatedLogoModel from "@/components/models/UndefeatedLogoModel";
import { Users, Smartphone, Megaphone, PlayCircle, Video, LayoutGrid, MessageSquareCheck, MessageCircle } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <ModelStage
        model={<UndefeatedLogoModel />}
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="UNDEFEATED"
      />

      {/* 1. HERO */}
      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="UGC UNIVERSITY BY UNDEFEATED"
          title="GET PAID BY BRANDS. ZERO FOLLOWERS NEEDED."
          description="Learn to film UGC that brands pay for, using just your phone."
          primaryButton={{
            text: "SEE THE PROGRAMS",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "JOIN THE DISCORD, FREE",
            href: "https://discord.gg/WxWZ4ugJj"
          }}
          scrollLabel="SCROLL TO DISCOVER"
          introDelay={0}
        />
      </div>

      {/* 2. WHAT IS UGC */}
      <div id="what-is-ugc" data-webild-section="WhatIsUgc" data-webild-section-id="WhatIsUgc-1" data-section="what-is-ugc" className="relative z-[45]">
        <WhatIsUgc
          tag="02 / THE FOUNDATION"
          title="WHAT IS UGC"
          description="User-Generated Content is short-form video that brands pay creators to film, then run as paid advertising."
          items={[
            {
              title: "Brands pay for content, not followers",
              subtitle: "ZERO AUDIENCE REQUIRED",
              description: "Brands don't buy your social reach—they buy high-converting video assets to run on their official ad accounts.",
              icon: Users
            },
            {
              title: "You film on your phone",
              subtitle: "NO GEAR NEEDED",
              description: "No expensive camera gear or studios required. Modern smartphones produce high-performing organic ad visuals.",
              icon: Smartphone
            },
            {
              title: "Brands run your videos as ads",
              subtitle: "HIGH-DEMAND MARKET",
              description: "E-commerce brands spend thousands daily testing new ad hooks and pay creators monthly retainers for fresh content.",
              icon: Megaphone
            }
          ]}
        />
      </div>

      {/* 3. THE UGC METHOD */}
      <div id="method" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="method" className="relative z-[45]">
        <ProcessBentoPanels
          tag="03 / THE UGC METHOD"
          title="THE UGC METHOD"
          description="The exact 3-step framework for landing consistent brand deals."
          items={[
            {
              title: "01 Position",
              description: "Pick a high-value niche brands already spend on."
            },
            {
              title: "02 Produce",
              description: "Recreate proven formats that land deals, post at volume."
            },
            {
              title: "03 Pitch",
              description: "Go straight to brands and close."
            }
          ]}
        />
      </div>

      {/* 4. WHAT'S INSIDE */}
      <div id="inside" data-webild-section="WhatsInside" data-webild-section-id="WhatsInside-1" data-section="inside" className="relative z-[45]">
        <WhatsInside
          tag="04 / PROGRAM ARCHITECTURE"
          title="WHAT'S INSIDE"
          description="Classroom video modules, live group calls, campaign board, accountability, and private Discord community."
          items={[
            {
              title: "Classroom video modules",
              category: "CURRICULUM",
              description: "Step-by-step video lessons detailing positioning, filming techniques, high-converting ad hooks, and contract scripts.",
              icon: PlayCircle
            },
            {
              title: "Live group calls",
              category: "COACHING",
              description: "Weekly interactive group strategy sessions, Q&As, and live script breakdowns with Caleb and top creators.",
              icon: Video
            },
            {
              title: "Campaign board",
              category: "DEAL PIPELINE",
              description: "Access open, active brand campaigns directly seeking UGC creators ready to film and get paid immediately.",
              icon: LayoutGrid
            },
            {
              title: "Accountability + feedback",
              category: "SUPPORT",
              description: "Dedicated channels to get direct feedback on your video hooks, angles, and brand pitch decks before sending to clients.",
              icon: MessageSquareCheck
            },
            {
              title: "Private Discord community",
              category: "NETWORK",
              description: "24/7 access to an undefeated network of creators, sharing brand leads, winning pitch templates, and daily motivation.",
              icon: MessageCircle
            }
          ]}
        />
      </div>

      {/* 5. PRICING */}
      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="05 / MEMBERSHIP TIERS"
          title="INVEST IN YOUR MINDSET"
          description="Select the program tier that fits your goals, from core UGC training to elite private coaching."
          items={[
            {
              title: "Essentials",
              description: "Core video modules, UGC campaign board, and weekly group coaching.",
              price: "$1,000",
              period: "One-time payment",
              specs: [
                {
                  label: "Access",
                  value: "Essentials community"
                },
                {
                  label: "Curriculum",
                  value: "Core video modules"
                },
                {
                  label: "Group Calls",
                  value: "1 live call per week"
                },
                {
                  label: "1-on-1 Support",
                  value: "Open campaign board"
                }
              ],
              button: {
                text: "GET ESSENTIALS",
                href: "https://whop.com/theofficialundefeated/ugc-university-essentials/"
              }
            },
            {
              title: "Elite",
              description: "Full 4-stage course, 1-on-1 coaching with Caleb, and premium campaigns.",
              price: "$2,500",
              period: "One-time payment",
              badge: "MOST COMPLETE",
              highlighted: true,
              specs: [
                {
                  label: "Access",
                  value: "Private Elite community"
                },
                {
                  label: "Curriculum",
                  value: "Full 4-stage course"
                },
                {
                  label: "Group Calls",
                  value: "3 calls per week"
                },
                {
                  label: "1-on-1 Support",
                  value: "WhatsApp and Discord"
                }
              ],
              button: {
                text: "BOOK A CALL",
                href: "https://join.theundefeated.co/ugc-coaching"
              }
            }
          ]}
        />
      </div>

      {/* 6. FAQ */}
      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / QUESTIONS"
          title="FREQUENTLY ASKED"
          items={[
            {
              title: "Do I need followers?",
              description: "No. Brands are looking for content, not clout."
            },
            {
              title: "Do I need expensive gear?",
              description: "No, a modern phone works perfectly."
            },
            {
              title: "How fast is a first deal?",
              description: "Realistically two weeks to a month, depending on consistency and niche."
            },
            {
              title: "Is income guaranteed?",
              description: "No, it's real work and depends on your input."
            }
          ]}
        />
      </div>

      {/* 7. FINAL CTA */}
      <div id="final-cta" data-webild-section="FinalCta" data-webild-section-id="FinalCta-1" data-section="final-cta" className="relative z-[45]">
        <FinalCta
          tag="07 / JOIN UNDEFEATED"
          title="STAY UNDEFEATED"
          description="Join the community and start building your UGC income today."
          button={{
            text: "JOIN THE DISCORD, FREE",
            href: "https://discord.gg/WxWZ4ugJj"
          }}
        />
      </div>
    </>
  );
}
