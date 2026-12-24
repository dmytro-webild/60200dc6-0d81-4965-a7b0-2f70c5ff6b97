import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="UNDEFEATED"
          navItems={[
            {
              name: "UGC University",
              href: "#process"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Results",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          contact={{
            text: "Join the Discord",
            href: "https://discord.gg/WxWZ4ugJj"
          }}
          logoSrc="https://storage.googleapis.com/webild/users/user_3NUfg7rfaxlaC6J7tu8WQlrOSe0/site/f3f66624-e6f6-4fdb-a0f0-c841f34fd08a.png"
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="UNDEFEATED"
          links={[
            {
              text: "Terms",
              href: "/terms.html"
            },
            {
              text: "Privacy",
              href: "/privacy.html"
            },
            {
              text: "Refunds",
              href: "/refunds.html"
            },
            {
              text: "Disclaimer",
              href: "/disclaimer.html"
            }
          ]}
          tagline="For educational purposes only. Results are not guaranteed."
          copyright="© 2026 UNDEFEATED"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NUfg7rfaxlaC6J7tu8WQlrOSe0/site/f3f66624-e6f6-4fdb-a0f0-c841f34fd08a.png"
        />
      </footer>
    </div>
  );
}
