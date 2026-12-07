import { Outlet } from "react-router-dom";
import { Phone } from "lucide-react";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="logistics" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="Wolfgang Popp Viehtransport"
          navItems={[
            {
              name: "Leistungen",
              href: "/#services"
            },
            {
              name: "Über uns",
              href: "/#about"
            },
            {
              name: "Warum uns vertrauen",
              href: "/#trust"
            },
            {
              name: "FAQ",
              href: "/#faq"
            },
            {
              name: "Kontakt & Anfahrt",
              href: "/#contact"
            }
          ]}
          primaryButton={{
            text: "Fahrt anfragen",
            href: "/#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="logistics" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterFieldWordmark
          brand="Wolfgang Popp Viehtransport"
          offices={[
            "Dillishauser Str. 13, 86854 Amberg bei Buchloe (Landkreis Unterallgäu)",
            "Tel: +49 8241 6373"
          ]}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Startseite",
                  href: "/"
                },
                {
                  text: "Leistungen",
                  href: "/#services"
                },
                {
                  text: "Über uns",
                  href: "/#about"
                },
                {
                  text: "Kontakt & Anfahrt",
                  href: "/#contact"
                },
                {
                  text: "Impressum",
                  href: "/impressum"
                },
                {
                  text: "Datenschutz",
                  href: "/datenschutz"
                }
              ]
            }
          ]}
          copyright="© 2026 Wolfgang Popp Viehtransport"
          backToTop="Nach oben"
          imageSrc="https://img.b2bpic.net/free-photo/brown-cow-grazing-grass-covered-hill-near-forest_181624-47746.jpg"
          imageAlt="Brown cow grazing on the grass-covered hill near the forest"
          ariaLabel="Fußzeile der Website"
        />
      </footer>
      {/* Fixed mobile call button */}
      <div className="fixed bottom-4 right-4 z-40 sm:hidden">
        <a
          href="tel:+4982416373"
          className="flex items-center gap-2 rounded-full bg-accent px-4 py-3 font-medium text-accent-foreground shadow-lg border border-accent/30 transition-transform active:scale-95"
          aria-label="Anrufen: 08241 6373"
        >
          <Phone className="size-4 shrink-0" />
          <span className="text-sm font-semibold">Anrufen: 08241 6373</span>
        </a>
      </div>
    </div>
  );
}
