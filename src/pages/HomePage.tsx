import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import AboutParticleMast from "@/components/sections/about/AboutParticleMast";
import WhyUsSection from "@/components/sections/trust/WhyUsSection";
import FaqNumberedRows from "@/components/sections/faq/FaqNumberedRows";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="Amberg bei Buchloe"
        brand="Wolfgang Popp Viehtransport"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="Transport von Vieh im Unterallgäu"
          description="Pünktliche und tiergerechte Transporte für die Landwirtschaft aus Amberg bei Buchloe (Landkreis Unterallgäu). Zuverlässig im Unterallgäu und Umgebung."
          primaryButton={{
            text: "Fahrt anfragen",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Jetzt anrufen: 08241 6373",
            href: "tel:+4982416373"
          }}
          scrollHint="Mehr erfahren"
          introDelay={1.4}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Unsere Leistungen"
          title="Transporte nach Maß und Vorschrift"
          items={[
            {
              label: "Viehtransport",
              title: "Fachgerechter Transport von Vieh",
              imageSrc: "photo://Rinder auf der Weide im Allgäu",
              imageAlt: "Platzhalter: Rinder auf der Weide - Foto Wolfgang Popp Viehtransport",
              description: "Sicherer und schonender Transport für Rinder und andere Nutztiere."
            },
            {
              label: "Agrarlogistik",
              title: "Regionale Logistik im Allgäu",
              imageSrc: "photo://Allgäuer Landschaft mit Wiesen und Hügeln",
              imageAlt: "Platzhalter: Allgäuer Landschaft - Foto Wolfgang Popp Viehtransport",
              description: "Zuverlässige Transportfahrten für Landwirte und Agrarpartner im Unterallgäu und Umgebung."
            },
            {
              label: "Direktabholung",
              title: "Pünktliche Abholung ab Hof",
              imageSrc: "photo://Viehtransporter Tiertransport LKW auf dem Land",
              imageAlt: "Platzhalter: Viehtransporter - Foto Wolfgang Popp Viehtransport",
              description: "Termingerechte und stressfreie Verladung Ihrer Tiere direkt bei Ihrem Betrieb nach Absprache."
            },
            {
              label: "Tierwohl",
              title: "Ruhiger & tiergerechter Umgang",
              imageSrc: "photo://Rinderherde auf der Weide im Unterallgäu",
              imageAlt: "Platzhalter: Rinderherde auf der Weide - Foto Wolfgang Popp Viehtransport",
              description: "Erfahrung im ruhigen, tiergerechten Umgang mit Nutztieren auf jeder einzelnen Fahrt."
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutParticleMast" data-webild-section-id="AboutParticleMast-1" data-section="about">
        <AboutParticleMast
          label="Verlässlicher Partner"
          title="Erfahrung und Tierwohl im Unterallgäu"
          items={[
            {
              title: "Regionale Verankerung in Amberg bei Buchloe (Landkreis Unterallgäu)"
            },
            {
              title: "Ruhiger und fachgerechter Umgang mit Rindern und anderen Nutztieren"
            },
            {
              title: "Familienbetrieb aus der Region mit persönlichem Ansprechpartner"
            },
            {
              title: "Direkte Absprache und Termintreue bei Abholung ab Hof"
            }
          ]}
          scanLabel="Unterallgäu"
          scanMeta="Amberg bei Buchloe"
        />
      </div>

      <div id="trust" data-webild-section="WhyUsSection" data-webild-section-id="WhyUsSection-1" data-section="trust">
        <WhyUsSection
          tag="Vertrauen & Erfahrung"
          title="Warum Landwirte uns vertrauen"
          googleReviewLink="[GOOGLE-BEWERTUNGSLINK]"
        />
      </div>

      <div id="faq" data-webild-section="FaqNumberedRows" data-webild-section-id="FaqNumberedRows-1" data-section="faq">
        <FaqNumberedRows
          tag="Häufige Fragen"
          title="Wichtiges zu den Fahrten"
          items={[
            {
              title: "In welchem Umkreis führen Sie Tiertransporte durch?",
              description: "Unser Schwerpunkt liegt im Unterallgäu und Umgebung. Genaue Fahrstrecken und Umkreise stimmen wir gerne individuell per telefonischer Absprache mit Ihrem Betrieb ab."
            },
            {
              title: "Wie wird das Tierwohl während des Transports sichergestellt?",
              description: "Wir achten stets auf einen ruhigen, tiergerechten Umgang und eine schonende Verladung. Details zur Transportabwicklung besprechen wir gerne vorab per telefonischer Absprache."
            },
            {
              title: "Welche Nutztiere werden von Ihrem Betrieb transportiert?",
              description: "Wir übernehmen den fachgerechten Transport von Rindern und anderen Nutztieren. Spezielle Anfragen und Wünsche stimmen wir gerne per telefonischer Absprache ab."
            },
            {
              title: "Wie kann ein Transport schnell und einfach angefragt werden?",
              description: "Rufen Sie uns direkt unter +49 8241 6373 an oder nutzen Sie unser Anfrageformular auf der Website. Termine und Abläufe vereinbaren wir nach telefonischer Absprache."
            },
            {
              title: "Zu welchen Zeiten sind Sie für Anfragen erreichbar?",
              description: "Anfragen und Terminvereinbarungen erfolgen stets flexibel nach telefonischer Absprache unter +49 8241 6373."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Jetzt Transport direkt anfragen"
          submitText="Anfrage senden"
          successText="Danke! Wir melden uns schnellstmöglich."
          readout="Dillishauser Str. 13, 86854 Amberg"
          sendingText="Wird gesendet..."
          errorText="Senden fehlgeschlagen. Bitte erneut versuchen."
        />
      </div>
    </>
  );
}
