import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="ribbon"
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

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="MONEY + MINDSET"
          title="STAY UNDEFEATED"
          description="Learn to make money online, connect with members, and build an undefeated mindset."
          primaryButton={{
            text: "JOIN DISCORD, FREE",
            href: "https://discord.gg/WxWZ4ugJj"
          }}
          secondaryButton={{
            text: "EXPLORE UGC",
            href: "#process"
          }}
          scrollLabel="SCROLL TO DISCOVER"
          introDelay={0}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="COMMUNITY TRACKS"
          title="Master high-income digital skill sets."
          items={[
            {
              title: "UGC",
              category: "Brand Deals",
              description: "Create high-converting video content for brands without needing any existing followers.",
              imageSrc: "https://img.b2bpic.net/free-photo/female-yoga-teacher-practicing-outdoors_23-2148935449.jpg",
              imageAlt: "Female yoga teacher practicing outdoors"
            },
            {
              title: "TRADING",
              category: "Market Skills",
              description: "Build market discipline and execution strategies for daily digital cash flow.",
              imageSrc: "https://img.b2bpic.net/free-photo/urban-apartment-with-minimalist-home-office-wooden-furniture_482257-120933.jpg",
              imageAlt: "Urban apartment with a minimalist home office and wooden furniture"
            },
            {
              title: "COMMERCE",
              category: "Digital Stores",
              description: "Launch targeted e-commerce store systems aimed at high-converting buyer niches.",
              imageSrc: "https://img.b2bpic.net/free-photo/gray-concrete-building-with-lights_250224-75.jpg",
              imageAlt: "Gray concrete building with lights"
            },
            {
              title: "MINDSET",
              category: "Elite Focus",
              description: "Develop unshakeable discipline and daily habits to stay competitive and undefeated.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-desk-concept-wooden-table_23-2148459718.jpg",
              imageAlt: "Front view of desk concept on wooden table"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="01 / UGC METHOD"
          title="GET PAID BY BRANDS"
          description="Zero followers needed. Learn the exact framework for brand deals."
          items={[
            {
              title: "Position",
              description: "Pick a high-value niche brands already spend on."
            },
            {
              title: "Produce",
              description: "Recreate proven formats that land deals at volume."
            },
            {
              title: "Pitch",
              description: "Go straight to brands with converting templates."
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="MEMBERSHIP TIERS"
          title="INVEST IN YOUR MINDSET"
          description="Select the program tier that fits your goals, from free community access to elite private coaching."
          items={[
            {
              title: "Community",
              description: "Undefeated community and UGC University open channels.",
              price: "$0",
              period: "Free access",
              specs: [
                {
                  label: "Access",
                  value: "Open Discord channels"
                },
                {
                  label: "Curriculum",
                  value: "Community discussions"
                },
                {
                  label: "Group Calls",
                  value: "None included"
                },
                {
                  label: "1-on-1 Support",
                  value: "Public community"
                }
              ],
              button: {
                text: "JOIN THE DISCORD",
                href: "https://discord.gg/WxWZ4ugJj"
              }
            },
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

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="STUDENT WINS"
          title="MEMBERS ALREADY DOING IT"
          items={[
            {
              quote: "Landed my first paid brand deal within three weeks of joining UGC University. The pitching frameworks made all the difference.",
              name: "Kevin Sullivan",
              role: "UGC Creator",
              imageSrc: "https://img.b2bpic.net/free-photo/photographer-looking-dslr-camera-check-image-studio-taking-pictures-with-photography-equipment-lighting-male-model-using-focus-lens-backstage-lights-tools-as-hobby_482257-48706.jpg",
              imageAlt: "Photographer looking at dslr camera to check image in studio, taking pictures with photography equipment and lighting. Male model using focus lens, backstage lights and tools as hobby."
            },
            {
              quote: "I started with zero followers and zero experience. Within a month I closed two brand retainers using the exact scripts provided.",
              name: "Olivia Walsh",
              role: "UGC Creator",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-woman-taking-selfie_23-2148020485.jpg",
              imageAlt: "Modern woman taking a selfie"
            },
            {
              quote: "The community call accountability and campaign board access helped me scale my monthly brand income consistently.",
              name: "Daniel Foster",
              role: "Community Member",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-businessman-with-his-bicycle-looking-away_23-2148176123.jpg",
              imageAlt: "Portrait of a young businessman with his bicycle looking away"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / QUESTIONS"
          title="STAY INFORMED"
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

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="THE DISCORD IS OPEN"
          fields={[
            {
              name: "name",
              label: "Full Name",
              placeholder: "Enter your full name",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "caleb@theundefeated.co",
              required: true
            },
            {
              name: "handle",
              label: "Social Handle",
              placeholder: "@yourhandle"
            },
            {
              name: "message",
              label: "Your Message",
              type: "textarea",
              placeholder: "Questions about UGC University or community",
              required: true
            }
          ]}
          servicesLabel="Interested In"
          services={[
            "Free Discord",
            "Essentials Tier",
            "Elite Coaching",
            "Brand Deals"
          ]}
          button={{
            text: "Send Message"
          }}
          successText="Message sent successfully. We will reach out soon."
          sendingText="Sending..."
          errorText="Unable to send message. Please try again."
        />
      </div>
    </>
  );
}
