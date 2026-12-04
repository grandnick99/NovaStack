import { useLang } from "../lib/LangContext";
import { requestBooking } from "../lib/bookingPrefill";
import { cx } from "../lib/cx";
import SectionLabel from "./ui/SectionLabel";
import Reveal from "./ui/Reveal";
import type { Price } from "../content/i18n";

/** "ab 1.400 €" or "59 € / Monat": small prefix, amount in display type, small unit. */
function PriceTag({
  price,
  fromLabel,
  size = "lg",
}: {
  price: Price;
  fromLabel: string;
  size?: "lg" | "md" | "sm";
}) {
  return (
    <p className="flex items-baseline gap-1.5 whitespace-nowrap">
      {price.from && <span className="font-grotesk text-sm text-paper/55">{fromLabel}</span>}
      <span
        className={cx(
          "font-display font-extrabold tracking-tight text-paper",
          size === "lg" && "text-3xl md:text-4xl",
          size === "md" && "text-2xl md:text-3xl",
          size === "sm" && "text-lg",
        )}
      >
        {price.amount}
      </span>
      {price.per && <span className="font-grotesk text-sm text-paper/55">{price.per}</span>}
    </p>
  );
}

/** Feature tick in the theme's accent colour. */
function Check() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="mt-[3px] h-3.5 w-3.5 flex-none"
      fill="none"
      stroke="rgb(var(--accent))"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

function FeatureList({ features, className }: { features: string[]; className?: string }) {
  return (
    <ul className={cx("space-y-3", className)}>
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-2.5 text-sm text-paper/80">
          <Check />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
}

/** One priced offer: website package or maintenance plan. The badged card is lit. */
function OfferCard({
  name,
  desc,
  price,
  priceSize,
  fromLabel,
  features,
  badge,
  cta,
  onRequest,
}: {
  name: string;
  desc?: string;
  price: Price;
  priceSize: "lg" | "md";
  fromLabel: string;
  features: string[];
  badge?: string;
  cta: string;
  onRequest: () => void;
}) {
  return (
    <article
      className={cx(
        "relative -mx-4 flex h-full flex-col rounded-slab px-4 py-7 sm:mx-0 sm:px-7",
        badge ? "glass-lit ring-1 ring-nova-sky/40" : "glass",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-display text-xl font-extrabold text-paper">{name}</h4>
        {badge && (
          <span className="whitespace-nowrap rounded-full bg-nova-sky/15 px-2.5 py-1 font-grotesk text-[10px] uppercase tracking-label text-nova-sky">
            {badge}
          </span>
        )}
      </div>
      {desc && <p className="mt-2 text-sm text-paper/60">{desc}</p>}
      <div className={desc ? "mt-6" : "mt-4"}>
        <PriceTag price={price} fromLabel={fromLabel} size={priceSize} />
      </div>
      <FeatureList features={features} className="mt-6 flex-1" />
      <button
        type="button"
        onClick={onRequest}
        className={cx("mt-8 w-full", badge ? "btn-primary sheen-mask" : "btn-ghost")}
      >
        {cta}
      </button>
    </article>
  );
}

/** Small uppercase label that opens each row of offers. */
function RowLabel({ children, sub }: { children: string; sub?: string }) {
  return (
    <div className="mt-14">
      <h3 className="font-grotesk text-[11px] uppercase tracking-label text-nova-sky/70">{children}</h3>
      {sub && <p className="mt-2 text-sm text-paper/60">{sub}</p>}
    </div>
  );
}

export default function Pricing() {
  const { t } = useLang();
  const p = t.pricing;

  return (
    <section id="preise" className="relative scroll-mt-24 py-[6vh]">
      <div className="shell">
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel>{p.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-paper md:text-5xl">
              {p.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-paper/60 md:text-lg">
              {p.sub}
            </p>
          </Reveal>
        </div>

        {/* Row 1: website packages, paid once; each includes three months of maintenance */}
        <RowLabel>{p.websites.heading}</RowLabel>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {p.websites.packages.map((pkg, i) => (
            <Reveal key={pkg.name} delay={0.05 * i}>
              <OfferCard
                name={pkg.name}
                desc={pkg.desc}
                price={pkg.price}
                priceSize="lg"
                fromLabel={p.fromLabel}
                features={pkg.features}
                badge={pkg.badge}
                cta={p.websites.cta}
                onRequest={() =>
                  requestBooking({ service: "web", message: p.prefill.package.replace("{name}", pkg.name) })
                }
              />
            </Reveal>
          ))}
        </div>
        <p className="mt-5 max-w-3xl text-sm text-paper/60">{p.websites.note}</p>

        {/* Row 2: monthly maintenance plans, each a strict superset of the one before */}
        <RowLabel sub={p.care.sub}>{p.care.heading}</RowLabel>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {p.care.plans.map((plan, i) => (
            <Reveal key={plan.name} delay={0.05 * i}>
              <OfferCard
                name={plan.name}
                desc={plan.desc}
                price={plan.price}
                priceSize="md"
                fromLabel={p.fromLabel}
                features={plan.features}
                cta={p.care.cta}
                onRequest={() =>
                  requestBooking({ service: "web", message: p.prefill.care.replace("{name}", plan.name) })
                }
              />
            </Reveal>
          ))}
        </div>
        <p className="mt-5 max-w-3xl text-sm text-paper/60">{p.care.note}</p>

        {/* One-time overhaul: bigger changes are priced once, never folded into the monthly plans */}
        <Reveal>
          <article className="glass relative -mx-4 mt-8 flex flex-col gap-6 rounded-slab px-4 py-7 sm:mx-0 sm:px-7 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="max-w-2xl">
              <h4 className="font-display text-xl font-extrabold text-paper">{p.rework.name}</h4>
              <p className="mt-2 text-sm text-paper/60">{p.rework.desc}</p>
              <p className="mt-3 text-xs leading-relaxed text-paper/55">{p.rework.note}</p>
            </div>
            <div className="flex flex-none flex-col gap-4 md:items-end">
              <PriceTag price={p.rework.price} fromLabel={p.fromLabel} size="md" />
              <button
                type="button"
                onClick={() => requestBooking({ service: "web", message: p.prefill.rework })}
                className="btn-ghost w-full md:w-auto"
              >
                {p.rework.cta}
              </button>
            </div>
          </article>
        </Reveal>

        {/* Row 3: the subscription (small setup fee, then monthly) and software (no fixed package) */}
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <article className="glass relative -mx-4 flex h-full flex-col rounded-slab px-4 py-7 sm:mx-0 sm:px-7">
              <h3 className="font-display text-xl font-extrabold text-paper">{p.abo.name}</h3>
              <p className="mt-2 text-sm text-paper/60">{p.abo.tagline}</p>
              <div className="mt-6">
                <PriceTag price={p.abo.price} fromLabel={p.fromLabel} size="md" />
                <p className="mt-1 font-grotesk text-sm text-paper/55">{p.abo.terms}</p>
              </div>
              <FeatureList features={p.abo.features} className="mt-6 flex-1" />
              <p className="mt-5 text-xs leading-relaxed text-paper/55">{p.abo.note}</p>
              <button
                type="button"
                onClick={() => requestBooking({ service: "web", message: p.prefill.abo })}
                className="btn-ghost mt-6 w-full"
              >
                {p.abo.cta}
              </button>
            </article>
          </Reveal>

          <Reveal delay={0.05}>
            <article className="glass relative -mx-4 flex h-full flex-col rounded-slab px-4 py-7 sm:mx-0 sm:px-7">
              <h3 className="font-display text-xl font-extrabold text-paper">{p.software.heading}</h3>
              <p className="mt-2 text-sm text-paper/60">{p.software.sub}</p>

              {/* A real sequence, so the steps are numbered */}
              <ol className="mt-6 flex-1 space-y-5">
                {p.software.steps.map((step, i) => (
                  <li key={step.name} className="flex gap-4">
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-nova-sky/25 font-grotesk text-xs text-nova-sky">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="font-grotesk text-base text-paper">{step.name}</p>
                        {step.price && <PriceTag price={step.price} fromLabel={p.fromLabel} size="sm" />}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-paper/60">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <button
                type="button"
                onClick={() => requestBooking({ service: "sw", message: p.prefill.workshop })}
                className="btn-ghost mt-8 w-full"
              >
                {p.software.cta}
              </button>
            </article>
          </Reveal>
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-paper/50">{p.legal}</p>
      </div>
    </section>
  );
}
