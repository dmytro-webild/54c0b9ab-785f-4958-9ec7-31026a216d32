import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import AboutParticleMast from "@/components/sections/about/AboutParticleMast";
import TestimonialCaseSlider from "@/components/sections/testimonial/TestimonialCaseSlider";
import FaqNumberedRows from "@/components/sections/faq/FaqNumberedRows";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="Unterallgäu Logistik"
        brand="Wolfgang Popp Viehtransport"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="Transport von Vieh im Unterallgäu"
          description="Pünktliche und tiergerechte Transporte für die Landwirtschaft aus Amberg. Zuverlässig in ganz Bayern."
          primaryButton={{
            text: "Fahrt anfragen",
            href: "#contact"
          }}
          readoutValue={99.8}
          readoutUnit="%"
          readoutCaption="Pünktliche Fahrten im Unterallgäu"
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
              imageSrc: "https://img.b2bpic.net/free-photo/photorealistic-view-cow-grazing-outdoors_23-2151294334.jpg",
              imageAlt: "Photorealistic view of cow grazing outdoors",
              description: "Sicherer und schonender Transport für Rinder und Schweine mit modernen Spezialfahrzeugen."
            },
            {
              label: "Agrarlogistik",
              title: "Regionale Logistik im Allgäu",
              imageSrc: "https://img.b2bpic.net/free-photo/end-road-with-beautiful-rainbow-after-rainy-weather_23-2151562901.jpg",
              imageAlt: "End of road with beautiful rainbow after rainy weather",
              description: "Zuverlässige Transportfahrten für Landwirte und Agrarpartner in ganz Bayern."
            },
            {
              label: "Direktabholung",
              title: "Pünktliche Abholung ab Hof",
              imageSrc: "https://img.b2bpic.net/free-photo/herd-cows-producing-milk-gruyere-cheese-france-spring_181624-44258.jpg",
              imageAlt: "Herd of cows producing milk for Gruyere cheese in France in the spring",
              description: "Termingerechte und stressfreie Verladung Ihrer Tiere direkt bei Ihrem Betrieb."
            },
            {
              label: "Tierwohl & Hygiene",
              title: "Höchste Standards bei der Fahrt",
              imageSrc: "https://img.b2bpic.net/free-photo/transport-logistics-concept_23-2151541901.jpg",
              imageAlt: "Transport and logistics concept",
              description: "Einhaltung strenger Hygienestandards und Tierschutzvorgaben bei jeder einzelnen Fahrt."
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
              title: "Regionale Verankerung in Amberg für die Landwirtschaft"
            },
            {
              title: "Ruhiger und fachgerechter Umgang mit allen Nutztieren"
            },
            {
              title: "Höchste Hygiene- und Tierschutzstandards auf jeder Fahrt"
            },
            {
              title: "Geschultes Fahrpersonal für sichere und pünktliche Ankunft"
            },
            {
              title: "Direkte Absprache und Termintreue bei Abholung ab Hof"
            }
          ]}
          scanLabel="Fuhrpark"
          scanMeta="Unterallgäu"
          meterValue={100}
          meterUnit="%"
          readout={{
            label: "Kundenzufriedenheit",
            value: 100,
            suffix: "%"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCaseSlider" data-webild-section-id="TestimonialCaseSlider-1" data-section="testimonial">
        <TestimonialCaseSlider
          tag="Kundenstimmen"
          title="Was unsere Partner sagen"
          items={[
            {
              quote: "Die Abholung der Rinder verläuft immer pünktlich und absolut schonend für die Tiere.",
              name: "Felix Müller",
              role: "Landwirt, Allgäuer Agrar",
              imageSrc: "https://img.b2bpic.net/free-photo/cow-resting-grass-covered-hills_181624-35260.jpg",
              imageAlt: "Cow resting on the grass-covered hills"
            },
            {
              quote: "Dank moderner Spezial-LKW kommen unsere Nutztiere stets stressfrei am Zielort an.",
              name: "Sophie Schneider",
              role: "Leitung, Fleischerei Mayer",
              imageSrc: "https://img.b2bpic.net/free-photo/cattle-grazing-sloping-green-pasture-rural-countryside_1308-188801.jpg",
              imageAlt: "Cattle Grazing on a Sloping Green Pasture in Rural Countryside"
            },
            {
              quote: "Saubere Fahrzeuge und vorbildliche Hygiene zeichnen den Transport ab Hof verlässlich aus.",
              name: "Jonas Richter",
              role: "Bio-Viehhalter, Biohof Allgäu",
              imageSrc: "https://img.b2bpic.net/free-photo/harvested-grain-field-captured-sunny-day-with-some-clouds-germany_181624-29772.jpg",
              imageAlt: "Harvested grain field captured on a sunny day with some clouds in Germany"
            },
            {
              quote: "Ein verlässlicher Partner aus Amberg für die tägliche Agrarlogistik in der Region.",
              name: "Lena Koch",
              role: "Agrargenossenschaft, Bayern Agrar",
              imageSrc: "https://img.b2bpic.net/free-photo/industrial-park-factory-building-warehouse_1417-1940.jpg",
              imageAlt: "Industrial Park, factory building, warehouse"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqNumberedRows" data-webild-section-id="FaqNumberedRows-1" data-section="faq">
        <FaqNumberedRows
          tag="Häufige Fragen"
          title="Wichtiges zu den Fahrten"
          items={[
            {
              title: "In welchem Umkreis führen Sie Tiertransporte durch?",
              description: "Unser Schwerpunkt liegt im Unterallgäu und ganz Bayern. Überregionale Transportfahrten stimmen wir gerne individuell und flexibel mit Ihrem Betrieb ab."
            },
            {
              title: "Wie wird das Tierwohl während des Transports sichergestellt?",
              description: "Unsere Fahrzeuge verfügen über rutschfeste Böden, Lüftungsanlagen und schonende Trennwände. Geschultes Fahrpersonal sorgt für eine ruhige und sichere Fahrt."
            },
            {
              title: "Welche Nutztiere werden von Ihrem Betrieb transportiert?",
              description: "Wir übernehmen den fachgerechten Transport von Rindern, Schweinen und weiteren Nutztieren für Landwirte, Agrarpartner und Schlachthöfe."
            },
            {
              title: "Wie kann ein Transport schnell und einfach angefragt werden?",
              description: "Rufen Sie uns direkt unter +49 8241 6373 an oder nutzen Sie unser Anfrageformular auf der Website für eine zügige Rückmeldung."
            },
            {
              title: "Welche Vorgaben zu Hygiene und Tierschutz werden eingehalten?",
              description: "Wir erfüllen sämtliche gesetzlichen Hygiene- und Tierschutzstandards. Alle Begleitpapiere und Reinigungsnachweise werden lückenlos geführt."
            },
            {
              title: "Zu welchen Zeiten sind Sie für Anfragen erreichbar?",
              description: "Wir sind von Montag bis Freitag zwischen 06:00 und 18:00 Uhr für Sie erreichbar. Termine zur Direktabholung ab Hof stimmen wir verlässlich ab."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Jetzt Transport direkt anfragen"
          submitText="Anfrage senden"
          successText="Vielen Dank! Wir melden uns umgehend bei Ihnen."
          readout="86854 Amberg / Allgäu"
          sendingText="Wird gesendet..."
          errorText="Senden fehlgeschlagen. Bitte erneut versuchen."
          labels={{
            name: "Name / Ansprechpartner",
            email: "E-Mail-Adresse",
            company: "Landwirtschaftsbetrieb",
            message: "Gewünschter Termin und Anzahl Tiere"
          }}
        />
      </div>
    </>
  );
}
