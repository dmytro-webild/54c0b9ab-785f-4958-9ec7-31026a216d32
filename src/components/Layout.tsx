import { Outlet } from "react-router-dom";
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
              href: "#services"
            },
            {
              name: "Über uns",
              href: "#about"
            },
            {
              name: "Referenzen",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Transport anfragen",
            href: "#contact"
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
            "Dillishauser Str. 13, 86854 Amberg",
            "Tel: +49 8241 6373"
          ]}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Startseite",
                  href: "#hero"
                },
                {
                  text: "Leistungen",
                  href: "#services"
                },
                {
                  text: "Über uns",
                  href: "#about"
                }
              ]
            },
            {
              title: "Leistungen",
              links: [
                {
                  text: "Rinder- & Viehtransport",
                  href: "#services"
                },
                {
                  text: "Agrarlogistik Unterallgäu",
                  href: "#services"
                },
                {
                  text: "Direktabholung ab Hof",
                  href: "#services"
                }
              ]
            },
            {
              title: "Unternehmen",
              links: [
                {
                  text: "Kundenstimmen",
                  href: "#testimonial"
                },
                {
                  text: "Häufige Fragen",
                  href: "#faq"
                },
                {
                  text: "Kontakt & Anfahrt",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Rechtliches",
              links: [
                {
                  text: "Impressum",
                  href: "#"
                },
                {
                  text: "Datenschutz",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Wolfgang Popp Viehtransport & Logistik. Alle Rechte vorbehalten."
          backToTop="Nach oben"
          imageSrc="https://img.b2bpic.net/free-photo/cows-fence_1308-41454.jpg"
          imageAlt="Rinderherde auf einer Allgäuer Weide"
          ariaLabel="Fußzeile der Website"
        />
      </footer>
    </div>
  );
}
