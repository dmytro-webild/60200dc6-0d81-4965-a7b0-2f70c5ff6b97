import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="UNDEFEATED"
          navItems={[
            {
              name: "Tracks",
              href: "#tracks"
            },
            {
              name: "What We Do",
              href: "#what-we-do"
            },
            {
              name: "UGC University",
              href: "#ugc-university"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          contact={{
            text: "Join Discord",
            href: "https://discord.gg/3gCYhcDY6D"
          }}
          logoSrc="https://storage.googleapis.com/webild/users/user_3NUfg7rfaxlaC6J7tu8WQlrOSe0/uploaded-1798132429561-9zvugpr4.png"
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
    </div>
  );
}
