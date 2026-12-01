import { useLang } from "../lib/LangContext";
import { navigate } from "../lib/router";
import SectionLabel from "./ui/SectionLabel";
import Reveal from "./ui/Reveal";

/** Minimal line glyph per guarantee — drawn, not stock iconography. */
function GuaranteeIcon({ i }: { i: number }) {
  const s = "rgb(var(--accent))";
  if (i === 0) {
    // Founder — a single person
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={s} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="3.4" />
        <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
      </svg>
    );
  }
  if (i === 1) {
    // Ownership — a key
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={s} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="12" r="3.4" />
        <path d="M11.4 12H20M17 12v3M20 12v3.4" />
      </svg>
    );
  }
  if (i === 2) {
    // Speed — a lightning bolt
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={s} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 3 5 13h6l-1 8 8-10h-6l1-8Z" />
      </svg>
    );
  }
  // Transparency — an eye
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={s} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.6" />
    </svg>
  );
}

export default function Proof() {
  const { t } = useLang();
  const p = t.proof;
  const projects = p.projects;

  return (
    <section id="referenzen" className="relative scroll-mt-24 py-[6vh]">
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

        {/* Guarantees — concrete trust signals that hold from day one */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.guarantees.map((g, i) => (
            <Reveal key={g.title} delay={0.04 * i}>
              <div className="glass relative -mx-4 flex h-full flex-col rounded-slab px-4 py-6 sm:mx-0 sm:px-6">
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-nova-sky/20 bg-nova-sky/[0.06]">
                  <GuaranteeIcon i={i} />
                </span>
                <h3 className="font-display text-base font-extrabold leading-snug text-paper">
                  {g.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/60">{g.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Project cards: hidden until proof.projects.items in i18n.ts has
            entries (e.g. the first client projects). Each item can carry a
            kind label, tech tags and an optional internal link. */}
        {projects.items.length > 0 && (
          <>
            <div className="mt-20 max-w-3xl md:mt-28">
              <Reveal>
                <SectionLabel>{projects.label}</SectionLabel>
              </Reveal>
              <Reveal delay={0.05}>
                <h3 className="mt-5 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-paper md:text-4xl">
                  {projects.title}
                </h3>
              </Reveal>
              {projects.sub && (
                <Reveal delay={0.1}>
                  <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-paper/60 md:text-lg">
                    {projects.sub}
                  </p>
                </Reveal>
              )}
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {projects.items.map((item, i) => {
                const link = item.link;
                return (
                  <Reveal key={item.title} delay={0.05 * i}>
                    <article className="glass-lit relative -mx-4 flex h-full flex-col rounded-slab px-4 py-6 sm:mx-0 sm:px-6 sm:py-7">
                      <p className="font-grotesk text-[11px] uppercase tracking-label text-nova-sky/70">
                        {item.kind}
                      </p>
                      <h4 className="mt-3 font-display text-xl font-extrabold text-paper">{item.title}</h4>
                      <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-paper/65">{item.body}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-nova-sky/15 bg-nova-sky/[0.04] px-2.5 py-1 font-grotesk text-[11px] text-paper/65"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                      {link && (
                        <a
                          href={link.href}
                          onClick={(e) => {
                            e.preventDefault();
                            navigate(link.href);
                          }}
                          className="mt-5 inline-flex w-fit items-center gap-1.5 font-grotesk text-sm text-nova-sky transition-colors hover:text-paper"
                        >
                          {link.label}
                          <span aria-hidden>→</span>
                        </a>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </>
        )}

        {/*
          Certifications / testimonials "coming soon" slots hidden until real
          documents/quotes exist — placeholders read as empty promises once
          the guarantees above already carry the trust argument. Re-enable
          (p.certificates / p.testimonials still defined in i18n.ts) for the
          next larger update once Nick has certificates and reviews to show.
        */}
      </div>
    </section>
  );
}
