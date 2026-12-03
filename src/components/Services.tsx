import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useLang } from "../lib/LangContext";
import { scrollToId } from "../lib/smoothScroll";
import { cx } from "../lib/cx";
import { EASE } from "../lib/motion";
import SectionLabel from "./ui/SectionLabel";
import Reveal from "./ui/Reveal";
import type { ServiceContent } from "../content/i18n";

/* Illustration je Leistung. Alle drei bauen auf Platten auf wie das Logo,
   aber jede hat ihre eigene Silhouette, damit sich die Karten im Stapel
   unterscheiden:
     01 Websites   – drei flache Platten, das Seitenlayout liegt obenauf
     02 Software   – zwei Platten, Monitor und Telefon stehen aufrecht darauf
     03 KI         – eine dicke Platte mit dem Agenten-Netz, darüber schwebt
                     der Knoten, der alle steuert
   Farben über currentColor + text-nova-*, damit hell und dunkel stimmen. */
const PLATE = 180; // Kantenlänge einer Platte, vor der Projektion
const CX = 200; // Mitte der Zeichenfläche
const ISO = 0.866; // cos 30°
// Flacher als echte Isometrie (0.5): breiter, füllt die querformatige Spalte.
const Q = 0.42;
const CONTENT = PLATE / 160; // flache Inhalte sind auf 160er-Platten gezeichnet
const SHADOW = "rgba(4, 10, 30, 0.28)";

/** Plattenpunkt (x, y, Höhe z) auf die Zeichenfläche. */
const at = (x: number, y: number, top: number, z = 0) => [CX + ISO * (x - y), top + Q * (x + y) - z];
/** Flache Inhalte auf einer Platte. */
const onPlate = (top: number) => `matrix(${ISO} ${Q} ${-ISO} ${Q} ${CX} ${top})`;
/** Aufrechte Fläche: beginnt bei (x, y) in Höhe h und läuft entlang (dx, dy). */
const upright = (x: number, y: number, top: number, h: number, dx: number, dy: number) => {
  const [e, f] = at(x, y, top, h);
  return `matrix(${ISO * (dx - dy)} ${Q * (dx + dy)} 0 1 ${e} ${f})`;
};
const pts = (p: number[][]) => p.map((q) => q.map((n) => n.toFixed(1)).join(",")).join(" ");

const lineProps = {
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
};

/** Fläche mit deckendem Grund (Seitenfarbe) und Akzent darüber. */
function Solid({ p, o, stroke = 0 }: { p: number[][]; o: number; stroke?: number }) {
  return (
    <g>
      <polygon points={pts(p)} className="text-nova-ink" fill="currentColor" />
      <polygon
        points={pts(p)}
        className="text-nova-sky"
        fill="currentColor"
        fillOpacity={o}
        stroke={stroke ? "currentColor" : "none"}
        strokeOpacity={stroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
    </g>
  );
}

function Plate({ top, strong = false, depth = 7 }: { top: number; strong?: boolean; depth?: number }) {
  const T = at(0, 0, top);
  const R = at(PLATE, 0, top);
  const B = at(PLATE, PLATE, top);
  const L = at(0, PLATE, top);
  const down = (q: number[]) => [q[0], q[1] + depth];
  return (
    <g>
      <Solid p={[L, B, down(B), down(L)]} o={strong ? 0.4 : 0.26} />
      <Solid p={[B, R, down(R), down(B)]} o={strong ? 0.6 : 0.4} />
      <Solid p={[T, R, B, L]} o={strong ? 0.16 : 0.08} stroke={strong ? 0.8 : 0.5} />
      {/* Lichtkante an den hinteren Rändern — liest sich als Glaskante */}
      <polyline
        points={pts([L, T, R])}
        className="text-nova-mist"
        stroke="currentColor"
        strokeOpacity={strong ? 0.9 : 0.45}
        strokeWidth={1.4}
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  );
}

/** Aufrechte Scheibe (Monitor, Telefon): Front, Oberkante, sichtbare Stirnseite. */
function Slab({
  x0, x1, y0, y1, h, top, along, children,
}: {
  x0: number; x1: number; y0: number; y1: number; h: number; top: number;
  along: "x" | "y"; // entlang welcher Plattenachse die Front läuft
  children: ReactNode;
}) {
  const topFace = [at(x0, y0, top, h), at(x1, y0, top, h), at(x1, y1, top, h), at(x0, y1, top, h)];
  // Front zeigt zum Betrachter (+x bzw. +y), die Stirnseite liegt am vorderen Ende.
  const end =
    along === "y"
      ? [at(x0, y1, top, h), at(x1, y1, top, h), at(x1, y1, top, 0), at(x0, y1, top, 0)]
      : [at(x1, y0, top, h), at(x1, y1, top, h), at(x1, y1, top, 0), at(x1, y0, top, 0)];
  const face =
    along === "y" ? upright(x1, y1, top, h, 0, -1) : upright(x0, y1, top, h, 1, 0);
  return (
    <g>
      <Solid p={end} o={0.34} />
      <Solid p={topFace} o={0.55} stroke={0.6} />
      <g transform={face}>{children}</g>
    </g>
  );
}

/* 01 — Seitenlayout auf der obersten Platte */
function WebArt() {
  const layers = [112, 86, 60];
  return (
    <>
      <Glow cy={246} />
      {layers.map((top, i) => (
        <Plate key={top} top={top} strong={i === layers.length - 1} />
      ))}
      <g transform={onPlate(60)}>
        <g transform={`scale(${CONTENT})`} className="text-nova-sky">
          <rect x="16" y="16" width="128" height="12" rx="3" fill="currentColor" fillOpacity="0.16" {...lineProps} strokeOpacity="0.55" strokeWidth="1" />
          <rect x="16" y="38" width="72" height="44" rx="4" fill="currentColor" fillOpacity="0.6" />
          <path d="M98 44 H144 M98 53 H138 M98 62 H130" {...lineProps} strokeOpacity="0.9" strokeWidth="1.6" />
          <rect x="98" y="70" width="34" height="12" rx="6" fill="currentColor" fillOpacity="0.95" />
          {[16, 61, 106].map((x) => (
            <rect key={x} x={x} y="94" width="38" height="44" rx="4" fill="currentColor" fillOpacity="0.16" {...lineProps} strokeOpacity="0.75" strokeWidth="1" />
          ))}
          <path d="M16 148 H144" {...lineProps} strokeOpacity="0.3" strokeWidth="1" />
        </g>
      </g>
    </>
  );
}

/* 02 — Monitor und Telefon stehen auf den Platten: dieselben Daten, jedes Gerät */
function SoftwareArt() {
  const top = 118;
  const H = 92; // Monitorhöhe
  const P = 74; // Telefonhöhe
  return (
    <>
      <Glow cy={262} />
      <Plate top={144} />
      <Plate top={top} strong />
      {/* Schatten der beiden Geräte auf der Platte */}
      <g transform={onPlate(top)}>
        <polygon points="34,20 50,24 50,154 34,150" fill={SHADOW} />
        <polygon points="140,60 176,60 182,70 146,70" fill={SHADOW} />
      </g>

      <Slab x0={28} x1={34} y0={20} y1={150} h={H} top={top} along="y">
        <g className="text-nova-sky">
          <rect x="0" y="0" width="130" height={H} rx="4" className="text-nova-ink" fill="currentColor" />
          <rect x="0" y="0" width="130" height={H} rx="4" fill="currentColor" fillOpacity="0.14" {...lineProps} strokeOpacity="0.85" strokeWidth="1.1" />
          <path d="M0 11 H130" {...lineProps} strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="7" cy="5.5" r="1.7" fill="currentColor" />
          <circle cx="13" cy="5.5" r="1.7" fill="currentColor" fillOpacity="0.5" />
          <rect x="4" y="15" width="22" height="73" rx="2" fill="currentColor" fillOpacity="0.28" />
          {[20, 28, 36].map((y) => (
            <rect key={y} x="8" y={y} width="14" height="4" rx="2" fill="currentColor" fillOpacity="0.75" />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x="31" y={18 + i * 11} width="7" height="7" rx="1.5" fill="currentColor" fillOpacity={i === 1 ? 0.95 : 0.5} />
              <path d={`M42 ${21.5 + i * 11} H${i % 2 ? 76 : 86}`} {...lineProps} strokeOpacity="0.8" strokeWidth="1.3" />
            </g>
          ))}
          {[12, 20, 15, 26, 21, 30].map((h, i) => (
            <rect key={i} x={32 + i * 9} y={86 - h} width="6" height={h} rx="1.2" fill="currentColor" fillOpacity={i === 5 ? 0.95 : 0.5} />
          ))}
          <rect x="96" y="16" width="28" height="30" rx="3" fill="currentColor" fillOpacity="0.45" />
          <rect x="96" y="52" width="28" height="34" rx="3" fill="currentColor" fillOpacity="0.1" {...lineProps} strokeOpacity="0.6" strokeWidth="1" />
          <path d="M99 80 L105 72 L111 76 L117 63 L121 66" {...lineProps} strokeOpacity="0.95" strokeWidth="1.4" fill="none" strokeLinejoin="round" />
        </g>
      </Slab>

      <Slab x0={140} x1={176} y0={54} y1={60} h={P} top={top} along="x">
        <g className="text-nova-sky">
          <rect x="0" y="0" width="36" height={P} rx="6" className="text-nova-ink" fill="currentColor" />
          <rect x="0" y="0" width="36" height={P} rx="6" fill="currentColor" fillOpacity="0.16" {...lineProps} strokeOpacity="0.9" strokeWidth="1.1" />
          <path d="M14 6 H22" {...lineProps} strokeOpacity="0.7" strokeWidth="1.4" />
          {[14, 28, 42].map((y, r) =>
            [5, 19].map((x, c) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="12" height="10" rx="2.5" fill="currentColor" fillOpacity={(r + c) % 2 ? 0.4 : 0.85} />
            )),
          )}
          <rect x="12" y="62" width="12" height="4" rx="2" fill="currentColor" fillOpacity="0.6" />
        </g>
      </Slab>
    </>
  );
}

/* 03 — Agenten-Netz auf einer dicken Platte, darüber der steuernde Knoten */
function AiArt({ id }: { id: string }) {
  const top = 140;
  // Knoten in 160er-Plattenkoordinaten, auf einem Sechseck um die Mitte
  const nodes = [0, 60, 120, 180, 240, 300].map((a) => {
    const r = (a * Math.PI) / 180;
    return [80 + Math.cos(r) * 58, 80 + Math.sin(r) * 58];
  });
  const screen = nodes.map(([x, y]) => at(x * CONTENT, y * CONTENT, top));
  const [hx, hy] = at(90, 90, top, 122); // schwebender Knoten über der Mitte
  const [px, py] = at(90, 90, top); // Landepunkt auf der Platte
  return (
    <>
      <Glow cy={270} />
      <Plate top={top} strong depth={13} />
      <g transform={onPlate(top)}>
        <g transform={`scale(${CONTENT})`} className="text-nova-sky">
          <circle cx="80" cy="80" r="72" fill="none" {...lineProps} strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 6" />
          <polygon points={nodes.map((n) => n.join(",")).join(" ")} fill="currentColor" fillOpacity="0.06" {...lineProps} strokeOpacity="0.5" strokeWidth="1.1" />
          <circle cx="80" cy="80" r="13" fill="currentColor" fillOpacity="0.18" {...lineProps} strokeOpacity="0.7" strokeWidth="1" />
          <circle cx="80" cy="80" r="4" fill="currentColor" />
          {nodes.map(([x, y], i) => (
            <rect key={i} x={x - 10} y={y - 10} width="20" height="20" rx="4.5" fill="currentColor" fillOpacity={i % 2 ? 0.45 : 0.8} {...lineProps} strokeOpacity="0.9" strokeWidth="1" />
          ))}
        </g>
      </g>

      {/* Lichtsäule und Strahlen vom Knoten zu jedem Agenten */}
      <g className="text-nova-sky">
        <line x1={hx} y1={hy} x2={px} y2={py} {...lineProps} strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 5" />
        {screen.map(([x, y], i) => (
          <g key={i}>
            <line x1={hx} y1={hy} x2={x} y2={y} {...lineProps} strokeOpacity="0.32" strokeWidth="1.1" />
            <line x1={hx} y1={hy} x2={x} y2={y} {...lineProps} strokeOpacity="0.95" strokeWidth="1.6" className="svc-pulse" style={{ animationDelay: `${i * 0.35}s` }} />
          </g>
        ))}
        <ellipse cx={hx} cy={hy} rx="38" ry="13" fill="none" {...lineProps} strokeOpacity="0.35" strokeWidth="1" />
        <circle cx={hx} cy={hy} r="22" fill="currentColor" fillOpacity="0.35" filter={`url(#${id}-soft)`} />
        <circle cx={hx} cy={hy} r="13" className="text-nova-ink" fill="currentColor" />
        <circle cx={hx} cy={hy} r="13" fill="currentColor" fillOpacity="0.3" {...lineProps} strokeOpacity="0.95" strokeWidth="1.2" />
        <circle cx={hx} cy={hy} r="5.5" fill="currentColor" />
      </g>
    </>
  );
}

function Glow({ cy }: { cy: number }) {
  return <ellipse cx={CX} cy={cy} rx="160" ry="30" className="text-nova-sky" fill="currentColor" fillOpacity="0.22" filter="url(#svc-blur)" />;
}

function ServiceArt({ kind }: { kind: string }) {
  const id = `svc-${kind}`;
  return (
    <svg
      viewBox="34 40 332 266"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <filter id="svc-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id={`${id}-soft`} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      {kind === "web" ? <WebArt /> : kind === "ai" ? <AiArt id={id} /> : <SoftwareArt />}
    </svg>
  );
}

function ServiceCard({
  service,
  topPx,
  isLast,
}: {
  service: ServiceContent;
  topPx: number;
  isLast: boolean;
}) {
  const { t } = useLang();

  return (
    // Gestapelt nur ab md: auf dem Handy ist eine Karte höher als der
    // Bildschirm — klebt sie oben fest, schiebt sich die nächste über ihren
    // unteren Teil, bevor man ihn je gesehen hat.
    <div className="md:sticky" style={{ top: topPx }}>
      {/* Entrance: a plain rise + fade. The 3D plane-tilt was removed because it
          made the frosted card flicker see-through mid-animation; the backdrop
          blur is kept (it's not what janked the scroll — that was the page's
          fixed-attachment background). */}
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
      >
      {/* The card bleeds past the shell text grid by exactly its own horizontal
          padding, so the copy inside sits on the same grid as unboxed text. */}
      <article className="card-frost relative -mx-4 overflow-hidden rounded-slab md:-mx-8">
        {/* dense, legible matte slab (theme-aware). Only the frontmost card in
            the stack casts the deep drop shadow, so the deck reads as one
            shadow rather than three piled-up edges. */}
        <div className={cx("glass-card absolute inset-0", isLast && "glass-card--front")} />

        <div className="relative grid gap-8 px-4 py-7 md:grid-cols-12 md:gap-10 md:px-8 md:py-10 lg:py-12">
          {/* Left: copy */}
          <div className="md:col-span-7">
            <div className="flex items-center gap-4">
              <span className="font-display text-5xl font-extrabold leading-none text-azure-gradient md:text-6xl">
                {service.index}
              </span>
              <span className="h-10 w-px bg-nova-sky/20" />
              <div>
                <h3 className="font-display text-2xl font-extrabold text-paper md:text-3xl">
                  {service.title}
                </h3>
              </div>
            </div>

            <p className="mt-6 max-w-md font-grotesk text-lg font-light text-nova-mist md:text-xl">
              {service.tagline}
            </p>
            <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-paper/60 md:text-base">
              {service.body}
            </p>

            <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {service.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-paper/80">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rotate-45 bg-gradient-to-br from-nova-mist to-nova-sky" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Rechts: die Illustration füllt die Spalte, ohne Kachel dahinter.
              Das Ergebnis steht darunter, nur durch eine Haarlinie getrennt. */}
          <div className="flex flex-col md:col-span-5">
            <div className="relative min-h-[230px] flex-1 md:min-h-[260px]">
              <ServiceArt kind={service.key} />
            </div>
            <div className="mt-6 border-t border-nova-sky/15 pt-4">
              <span className="mb-1.5 block font-grotesk text-[10px] uppercase tracking-label text-nova-sky/70">
                {t.servicesIntro.resultLabel}
              </span>
              <p className="text-pretty text-sm leading-relaxed text-paper/75">{service.outcome}</p>
            </div>
          </div>
        </div>

        {/* hairline accent at the very top edge of the slab */}
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-nova-sky/50 to-transparent" />
      </article>
      </motion.div>
    </div>
  );
}

export default function Services() {
  const { t } = useLang();
  const services = t.services;

  return (
    <section id="leistungen" className="relative scroll-mt-24 pb-[6vh] pt-[7vh]">
      <div className="shell">
        <div className="mb-14 max-w-3xl md:mb-20">
          <Reveal>
            <SectionLabel>{t.servicesIntro.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-paper md:text-6xl">
              {t.servicesIntro.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-paper/60 md:text-lg">
              {t.servicesIntro.sub}
            </p>
          </Reveal>
        </div>
      </div>

      {/* Sticky stacking deck */}
      <div className="shell">
        <div className="relative flex flex-col gap-6">
          {services.map((s, i) => (
            <ServiceCard
              key={s.key}
              service={s}
              topPx={104 + i * 26}
              isLast={i === services.length - 1}
            />
          ))}
        </div>
      </div>

      {/* soft CTA after the deck */}
      <div className="shell mt-16 md:mt-24">
        <Reveal className="flex flex-col items-start justify-between gap-5 border-t border-nova-sky/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-md font-grotesk text-lg font-light text-paper/70">
            {t.servicesIntro.sub.split(".")[0]}.
          </p>
          <button onClick={() => scrollToId("termin")} className="btn-primary sheen-mask whitespace-nowrap">
            {t.nav.cta}
            <span aria-hidden>→</span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
