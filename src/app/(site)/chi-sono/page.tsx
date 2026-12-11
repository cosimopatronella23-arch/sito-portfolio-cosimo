import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { getSiteSettings } from "@/lib/data/settings";
import { getPublishedServices } from "@/lib/data/services";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Chi sono: web e graphic designer",
    description:
      "Cosimo Patronella, Web & Graphic Designer a Roma e tra Taranto e Grottaglie. Siti su misura, veloci e accessibili, dall'idea al lancio.",
    path: "/chi-sono",
  });
}

// Fatti forniti da Cosimo nel brief del 09/12/2026.
const FATTI = [
  { numero: "8", testo: "anni di esperienza" },
  { numero: "30+", testo: "progetti realizzati" },
  { numero: "1", testo: "persona dall'idea al lancio" },
];

const PRINCIPI = [
  {
    titolo: "Su misura",
    testo:
      "Niente template da marketplace: struttura, gerarchia e tipografia nascono dal tuo progetto.",
  },
  {
    titolo: "Veloci e accessibili",
    testo:
      "Siti leggeri, leggibili su ogni schermo e utilizzabili da tutti.",
  },
  {
    titolo: "Pensati per Google",
    testo:
      "La SEO entra nel progetto dal primo giorno, non come toppa finale.",
  },
  {
    titolo: "Tuoi davvero",
    testo:
      "Ogni sito si aggiorna in autonomia: ti mostro come gestirlo e resto disponibile anche dopo la consegna.",
  },
];

export default async function ChiSonoPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/chi-sono`,
    name: "Chi sono",
    mainEntity: { "@id": `${SITE_URL}/#person` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="theme-ink container-px pt-[120px] pb-16 sm:pt-[150px] sm:pb-24">
        <p className="text-xs font-semibold tracking-[0.14em] text-foreground-muted uppercase">
          Web &amp; Graphic Designer — Roma · Grottaglie · Taranto · da remoto
        </p>
        <h1 className="font-display mt-8 max-w-5xl text-[clamp(3rem,9vw,8rem)] leading-[0.88] font-extrabold tracking-[-0.055em]">
          <AnimatedText text="Chi sono." />
        </h1>

        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-border-strong pt-10 sm:mt-16 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col gap-6 lg:col-span-9">
            <p className="text-xl leading-relaxed sm:text-2xl">
              Sono Cosimo Patronella, progetto identità visive e siti web.
              Lavoro a Roma e in Puglia, tra Taranto e Grottaglie, e da remoto
              in tutta Italia.
            </p>
            <p className="max-w-2xl text-lg leading-relaxed text-foreground-muted">
              Chi mi scrive parla direttamente con chi progetta, sviluppa e
              pubblica il sito, dall&apos;idea al lancio. Niente passaparola,
              niente dieci persone in copia, niente template comprati e
              riempiti. E quando il progetto lo chiede, lavoro volentieri
              insieme ad agenzie e altri professionisti.
            </p>
          </div>
        </div>
      </header>

      <section aria-label="In numeri" className="theme-paper container-px py-16 sm:py-20">
        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {FATTI.map((f) => (
            <li key={f.testo} className="flex flex-col gap-2 border-t-2 border-foreground pt-5">
              <span className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none font-extrabold tracking-[-0.05em]">
                {f.numero}
              </span>
              <span className="text-lg text-foreground-muted">{f.testo}</span>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="come-lavoro"
        className="theme-paper container-px grid grid-cols-1 gap-10 pb-20 sm:pb-28 lg:grid-cols-12 lg:gap-6"
      >
        <div className="flex flex-col gap-6 lg:col-span-4">
          <h2
            id="come-lavoro"
            className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-bold tracking-[-0.04em]"
          >
            Come lavoro.
          </h2>
          <blockquote className="font-display text-xl leading-snug font-semibold tracking-[-0.02em] text-balance">
            &ldquo;Il primo cliente a cui deve piacere il sito è chi lo usa,
            non chi lo paga.&rdquo;
          </blockquote>
        </div>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {PRINCIPI.map((p) => (
            <li key={p.titolo} className="flex flex-col gap-2 border-t border-border-strong pt-5">
              <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{p.titolo}</h3>
              <p className="leading-relaxed text-foreground-muted">{p.testo}</p>
            </li>
          ))}
        </ul>
      </section>

      {services.length ? (
        <section
          aria-labelledby="cosa-faccio"
          className="theme-ink container-px grid grid-cols-1 gap-10 py-20 sm:py-28 lg:grid-cols-12 lg:gap-6"
        >
          <h2
            id="cosa-faccio"
            className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-bold tracking-[-0.04em] lg:col-span-4"
          >
            Cosa faccio.
          </h2>
          <ul className="border-b border-border-strong lg:col-span-7 lg:col-start-6">
            {services.map((s) => (
              <li key={s.slug} className="border-t border-border-strong">
                <Link
                  href={`/servizi/${s.slug}`}
                  data-cursor="link"
                  className="group flex items-center justify-between gap-6 py-5 text-lg font-semibold transition-colors hover:text-accent sm:text-xl"
                >
                  <span>{s.title}</span>
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <ClosingCta
        title="Parliamo del tuo progetto."
        text="La prima consulenza è gratuita: 15 minuti, senza impegno, per raccontarmi cosa ti serve."
        contactPhone={settings.contact_phone}
      />
    </>
  );
}
