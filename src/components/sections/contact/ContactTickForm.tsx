import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ChevronRight, MapPin, Phone, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import CornerTicks from "@/components/kit/CornerTicks";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactTickFormProps = {
  tag?: string;
  title?: string;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  readout?: string;
  ariaLabel?: string;
  className?: string;
};

const ContactTickForm = ({
  tag = "Kontakt",
  title = "Jetzt Transport direkt anfragen",
  submitText = "Anfrage senden",
  successText = "Danke! Wir melden uns schnellstmöglich.",
  sendingText = "Wird gesendet...",
  errorText = "Senden fehlgeschlagen. Bitte erneut versuchen.",
  readout = "Dillishauser Str. 13, 86854 Amberg",
  ariaLabel,
  className,
}: ContactTickFormProps) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const rowIn = useInView(rowRef, { once: true, amount: 0.2 });
  const form = useSiteForm();
  const words = title.split(/\s+/).filter(Boolean);

  return (
    <section aria-label={ariaLabel ?? title ?? "Kontakt"} className={cn("relative z-[1] bg-background py-[var(--section-space)] text-foreground", className)}>
      <div ref={rowRef} className="mx-auto flex flex-col w-[var(--container)]">
        <motion.div
          initial={reduce ? "show" : "hide"}
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="flex flex-col items-start gap-5 mb-[clamp(1.5rem,3vw,3rem)]"
        >
          {tag && (
            <motion.div
              variants={{ hide: { clipPath: "inset(0 100% 0 0)" }, show: { clipPath: "inset(0 0% 0 0)" } }}
              transition={{ duration: 0.4, ease: kit.ease }}
              className="rounded-[var(--radius)] bg-accent px-1.5 py-1"
            >
              <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground">{tag}</p>
            </motion.div>
          )}
          {title && (
            <h2 className="max-w-[14em] text-[length:var(--text-h1)] [overflow-wrap:anywhere]">
              <p className="sr-only">{title}</p>
              <div aria-hidden="true">
                {words.map((word, index) => (
                  <div key={index} className="-mb-[0.15em] mr-[0.24em] inline-flex overflow-hidden pb-[0.15em] last:mr-0">
                    <motion.div variants={{ hide: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: kit.slow, ease: kit.ease, delay: 0.2 + index * 0.03 }}>
                      {word}
                    </motion.div>
                  </div>
                ))}
              </div>
            </h2>
          )}
        </motion.div>

        <div className="grid grid-cols-1 gap-[clamp(1rem,2vw,1.5rem)] lg:grid-cols-[1.2fr_0.95fr]">
          <div className="relative p-[0.5rem]">
            <CornerTicks show={rowIn} />
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={rowIn || reduce ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="flex h-full flex-col rounded-[var(--radius-card)] bg-card px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground"
            >
              <form onSubmit={form.onSubmit} className="flex w-full flex-col gap-[clamp(1.25rem,2vw,1.75rem)]">
                {form.honeypot}
                <div className="grid grid-cols-1 gap-[clamp(1.25rem,2vw,1.75rem)] sm:grid-cols-2">
                  <label className="flex min-w-0 flex-col gap-2">
                    <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] text-muted-foreground">
                      Name <span className="text-accent">*</span>
                    </p>
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Ihr Name"
                      className="w-full border-b border-foreground/25 bg-transparent py-2 text-[length:var(--text-body)] leading-[1.4] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
                    />
                  </label>

                  <label className="flex min-w-0 flex-col gap-2">
                    <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] text-muted-foreground">
                      Telefon <span className="text-accent">*</span>
                    </p>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="08241 6373"
                      className="w-full border-b border-foreground/25 bg-transparent py-2 text-[length:var(--text-body)] leading-[1.4] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
                    />
                  </label>

                  <label className="flex min-w-0 flex-col gap-2">
                    <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] text-muted-foreground">
                      E-Mail <span className="text-xs opacity-60">(optional)</span>
                    </p>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder=""
                      className="w-full border-b border-foreground/25 bg-transparent py-2 text-[length:var(--text-body)] leading-[1.4] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
                    />
                  </label>

                  <label className="flex min-w-0 flex-col gap-2">
                    <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] text-muted-foreground">
                      Betrieb / Ort
                    </p>
                    <input
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="z. B. Biohof Amberg"
                      className="w-full border-b border-foreground/25 bg-transparent py-2 text-[length:var(--text-body)] leading-[1.4] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
                    />
                  </label>
                </div>

                <label className="flex min-w-0 flex-col gap-2">
                  <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] text-muted-foreground">
                    Termin und Anzahl Tiere
                  </p>
                  <input
                    name="details"
                    type="text"
                    placeholder="z. B. 5 Rinder am nächsten Dienstag"
                    className="w-full border-b border-foreground/25 bg-transparent py-2 text-[length:var(--text-body)] leading-[1.4] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
                  />
                </label>

                <label className="flex min-w-0 flex-col gap-2">
                  <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] text-muted-foreground">
                    Nachricht
                  </p>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Ihre Anmerkungen oder Fragen..."
                    className="w-full resize-none border-b border-foreground/25 bg-transparent py-2 text-[length:var(--text-body)] leading-[1.4] outline-none transition-colors duration-[var(--dur-fast)] focus:border-accent"
                  />
                </label>

                <div className="flex flex-col items-start gap-4 pt-2">
                  <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary group">
                    <p className="btn-label">{form.sending ? sendingText : form.failed ? errorText : submitText}</p>
                    <div aria-hidden="true" className="grid size-5 place-items-center rounded-[calc(var(--radius)*0.5)] bg-accent-foreground text-accent transition-colors duration-[var(--dur-fast)] group-hover:bg-accent group-hover:text-accent-foreground group-focus-visible:bg-accent group-focus-visible:text-accent-foreground">
                      <ChevronRight className="size-3.5" strokeWidth={2.5} />
                    </div>
                  </button>

                  <p className="text-xs text-muted-foreground leading-relaxed max-w-lg">
                    Ihre Angaben werden nur zur Bearbeitung Ihrer Anfrage verwendet. Mehr in der{" "}
                    <Link to="/datenschutz" className="underline underline-offset-2 text-foreground hover:text-accent transition-colors">
                      Datenschutzerklärung
                    </Link>
                    .
                  </p>

                  {form.sent && (
                    <motion.p
                      role="status"
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: kit.base, ease: kit.ease }}
                      className="text-pretty text-[length:var(--text-body)] font-medium text-accent leading-[1.4]"
                    >
                      {successText}
                    </motion.p>
                  )}
                </div>
              </form>
            </motion.div>
          </div>

          {/* Contact Info & Map Card */}
          <div className="relative p-[0.5rem] flex flex-col gap-4">
            <CornerTicks show={rowIn} delay={0.1} />
            
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={rowIn || reduce ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: kit.slow, ease: kit.ease, delay: 0.15 }}
              className="flex flex-col gap-6 rounded-[var(--radius-card)] bg-deep p-[clamp(1.25rem,2.5vw,2rem)] text-deep-foreground"
            >
              <div>
                <span className="font-mono text-[length:var(--text-label)] uppercase text-accent mb-2 block">
                  Kontakt & Standort
                </span>
                <h3 className="text-[length:var(--text-h3)] font-semibold text-white">
                  Wolfgang Popp Viehtransport
                </h3>
              </div>

              <div className="space-y-4 text-[length:var(--text-body)]">
                <div className="flex items-start gap-3">
                  <MapPin className="size-5 shrink-0 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-white">Adresse</p>
                    <p className="text-deep-foreground/80">Dillishauser Str. 13</p>
                    <p className="text-deep-foreground/80">86854 Amberg bei Buchloe</p>
                    <p className="text-deep-foreground/60 text-xs mt-0.5">(Landkreis Unterallgäu)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="size-5 shrink-0 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-white">Telefon</p>
                    <a
                      href="tel:+4982416373"
                      className="text-accent hover:underline font-medium text-[length:var(--text-body-lg)] transition-colors block mt-0.5"
                    >
                      +49 8241 6373
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-white/10">
                  <Clock className="size-5 shrink-0 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-white">Erreichbarkeit</p>
                    <p className="text-accent font-medium">nach telefonischer Absprache</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Interactive Map Visual */}
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={rowIn || reduce ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: kit.slow, ease: kit.ease, delay: 0.25 }}
              className="relative h-[220px] sm:h-[260px] w-full overflow-hidden rounded-[var(--radius-card)] bg-[color-mix(in_oklab,var(--deep),black_60%)]"
            >
              <iframe
                title="Karte Amberg Dillishauser Str. 13"
                src="https://www.openstreetmap.org/export/embed.html?bbox=10.6700%2C48.0300%2C10.7000%2C48.0600&amp;layer=mapnik&amp;marker=48.0465%2C10.6865"
                className="absolute inset-0 size-full border-0 grayscale contrast-125 opacity-80 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/90 via-transparent to-transparent" />
              {readout && (
                <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between rounded-[var(--radius)] bg-deep/90 px-3 py-2 backdrop-blur-sm text-xs font-mono text-accent">
                  <span className="truncate">{readout}</span>
                  <span className="shrink-0 text-[10px] text-white/60 ml-2">86854 Amberg</span>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactTickForm;

