import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import CornerTicks from "@/components/kit/CornerTicks";

export default function DatenschutzPage() {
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

        <h1 className="text-[length:var(--text-h1)] font-medium mb-8">Datenschutzerklärung</h1>

        <div className="relative p-[0.5rem]">
          <CornerTicks show />
          <div className="rounded-[var(--radius-card)] bg-card p-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground">
            <p className="text-[length:var(--text-body)] text-muted-foreground font-mono">
              [DATENSCHUTZERKLÄRUNG HIER EINFÜGEN]
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

