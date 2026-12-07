import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Phone, MapPin } from "lucide-react";
import CornerTicks from "@/components/kit/CornerTicks";

export default function ImpressumPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="py-[var(--section-space)] bg-background text-foreground min-h-[70vh]">
      <div className="w-[var(--container)] mx-auto max-w-4xl px-[var(--gutter)]">
        <Link
          to="/"
          className="btn-secondary group inline-flex items-center gap-[0.5rem] mb-8"
        >
          <ArrowLeft className="size-4 shrink-0" />
          <span className="btn-label">Zurück zur Startseite</span>
        </Link>

        <h1 className="text-[length:var(--text-h1)] font-medium mb-8">Impressum</h1>

        <div className="relative p-[0.5rem]">
          <CornerTicks show />
          <div className="grid gap-8 rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground">
            <div>
              <h2 className="text-[length:var(--text-h3)] font-semibold mb-2">Angaben gemäß § 5 TMG</h2>
              <p className="text-[length:var(--text-body)] font-medium">Wolfgang Popp Viehtransport</p>
              <p className="text-[length:var(--text-body)] text-muted-foreground">Inhaber: Wolfgang Popp</p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[length:var(--text-h3)] font-semibold mb-1">Anschrift</h2>
              <div className="flex items-start gap-3 text-[length:var(--text-body)] text-muted-foreground">
                <MapPin className="size-5 shrink-0 text-accent mt-0.5" />
                <div>
                  <p>Dillishauser Str. 13</p>
                  <p>86854 Amberg bei Buchloe (Landkreis Unterallgäu)</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[length:var(--text-h3)] font-semibold mb-1">Kontakt</h2>
              <div className="flex items-center gap-3 text-[length:var(--text-body)] text-muted-foreground">
                <Phone className="size-5 shrink-0 text-accent" />
                <a href="tel:+4982416373" className="hover:text-accent underline decoration-accent underline-offset-4 transition-colors">
                  +49 8241 6373
                </a>
              </div>
            </div>

            <div>
              <h2 className="text-[length:var(--text-h3)] font-semibold mb-2">Umsatzsteuer-ID</h2>
              <p className="text-[length:var(--text-body)] text-muted-foreground font-mono">
                USt-IdNr.: [FALLS VORHANDEN]
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

