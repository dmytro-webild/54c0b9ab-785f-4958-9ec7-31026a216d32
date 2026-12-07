import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import CornerTicks from "@/components/kit/CornerTicks";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TrustPoint = {
  title: string;
  description: string;
};

type WhyUsSectionProps = {
  tag?: string;
  title?: string;
  googleReviewLink?: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

const trustPoints: TrustPoint[] = [
  {
    title: "Familienbetrieb aus der Region",
    description: "Familienbetrieb aus der Region mit persönlichem Ansprechpartner.",
  },
  {
    title: "Direktabholung ab Hof",
    description: "Abholung direkt ab Hof nach Absprache.",
  },
  {
    title: "Tiergerechter Umgang",
    description: "Erfahrung im ruhigen, tiergerechten Umgang mit Nutztieren.",
  },
];

export default function WhyUsSection({
  tag = "Vertrauen & Erfahrung",
  title = "Warum Landwirte uns vertrauen",
  googleReviewLink = "[GOOGLE-BEWERTUNGSLINK]",
  className,
}: WhyUsSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const cardGridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardGridRef, { once: true, amount: 0.2 });
  const words = title.split(/\s+/).filter(Boolean);

  return (
    <section
      ref={sectionRef}
      id="trust"
      data-section="trust"
      aria-label={title}
      className={cn("relative z-[1] bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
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
        </motion.div>

        <div ref={cardGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
          {trustPoints.map((point, index) => (
            <div key={index} className="relative p-[0.5rem] flex flex-col h-full">
              <CornerTicks show={isInView} delay={0.1 * index} />
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={isInView || reduce ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.08 * index }}
                className="flex flex-col justify-between h-full rounded-[var(--radius-card)] bg-card p-[clamp(1.25rem,2vw,1.75rem)] text-card-foreground"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <p aria-hidden="true" className="shrink-0 rounded-[var(--radius)] bg-accent px-[0.5rem] py-[0.3125rem] font-mono text-[length:var(--text-label)] leading-none text-accent-foreground">
                      {pad(index + 1)}
                    </p>
                  </div>
                  <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.03em] [overflow-wrap:anywhere]">
                    {point.title}
                  </h3>
                  <p className="text-pretty text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
          className="mt-[clamp(2.5rem,4vw,3.5rem)] flex justify-start sm:justify-center"
        >
          <a
            href={googleReviewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group inline-flex items-center gap-[0.75rem]"
          >
            <p className="btn-label">Bewerten Sie uns bei Google</p>
            <div aria-hidden="true" className="grid size-5 place-items-center rounded-[calc(var(--radius)*0.5)] bg-accent-foreground text-accent transition-colors duration-[var(--dur-fast)] group-hover:bg-accent group-hover:text-accent-foreground group-focus-visible:bg-accent group-focus-visible:text-accent-foreground">
              <Star className="size-3.5 fill-current" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

