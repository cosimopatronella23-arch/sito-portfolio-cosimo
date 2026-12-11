import type { Metadata } from "next";
import Link from "next/link";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Button } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/data/settings";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Pacchetti per siti web su misura",
    description:
      "Sito vetrina, sito completo o con funzioni su misura: cosa include ogni pacchetto e cosa no. Preventivo scritto dopo una consulenza gratuita di 15 minuti.",
    path: "/pacchetti",
  });
}

type Voce = { text: string };

interface Pacchetto {
  /** Va nell'indirizzo di /contatti, che scrive il pacchetto nel messaggio. */
  slug: string;
  nome: string;
  perChi: string;
  include: Voce[];
  esclude: Voce[];
  evidenza?: boolean;
}

const PACCHETTI: Pacchetto[] = [
  {
    slug: "vetrina",
    nome: "Sito vetrina",
    perChi:
      "Per professionisti e piccole attività che devono presentarsi bene e farsi contattare.",
    include: [
      { text: "Sito su misura, niente template" },
      { text: "Le pagine essenziali: chi sei, cosa fai, contatti" },
      { text: "Design pensato prima di tutto per lo smartphone" },
      { text: "Modulo di contatto" },
      { text: "SEO di base, velocità e accessibilità" },
      { text: "Testi e immagini aggiornabili da te" },
      { text: "Formazione per gestirlo e assistenza dopo la consegna" },
    ],
    esclude: [
      { text: "Blog e sezioni aggiornabili (eventi, progetti, gallerie)" },
      { text: "E-commerce e pagamenti online" },
      { text: "Logo e identità visiva" },
      { text: "Dominio e hosting (costi annuali, indicati nel preventivo)" },
    ],
  },
  {
    slug: "completo",
    nome: "Sito completo",
    perChi:
      "Per attività e associazioni con più contenuti, che pubblicano spesso e vogliono farsi trovare su Google.",
    include: [
      { text: "Tutto quello del sito vetrina" },
      { text: "Più pagine e una struttura dei contenuti più ricca" },
      { text: "Blog o news" },
      { text: "Sezioni che aggiorni da solo: eventi, progetti, gallerie" },
      { text: "SEO on-page completa: titoli, meta description, dati strutturati" },
      { text: "Google Search Console e Google Analytics" },
      { text: "Profilo dell'attività su Google per la ricerca locale" },
    ],
    esclude: [
      { text: "E-commerce, pagamenti e aree riservate" },
      { text: "Logo e identità visiva" },
      { text: "Dominio e hosting (costi annuali, indicati nel preventivo)" },
    ],
    evidenza: true,
  },
  {
    slug: "su-misura",
    nome: "Sito con funzioni su misura",
    perChi:
      "Per chi deve vendere online o ha bisogno di uno strumento che lavori al posto suo.",
    include: [
      { text: "Tutto quello del sito completo" },
      { text: "E-commerce, oppure vendita di corsi con area personale e pagamenti" },
      { text: "Funzioni sviluppate su misura: calendari, gestione annunci, aree riservate" },
      { text: "Formazione per gestire prodotti, ordini e magazzino" },
    ],
    esclude: [
      { text: "Logo e identità visiva" },
      { text: "Dominio, hosting e commissioni dei servizi di pagamento" },
      { text: "Gestione continuativa del sito (servizio a parte)" },
    ],
  },
];

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "Perché non pubblichi i prezzi?",
    a: "Perché due siti con lo stesso numero di pagine possono richiedere lavori molto diversi, e un numero scritto qui sarebbe giusto per pochi. Dopo la consulenza gratuita ricevi un preventivo scritto, con tutto quello che è incluso e niente voci a sorpresa.",
  },
  {
    q: "E se il mio progetto non rientra in nessun pacchetto?",
    a: "Succede spesso. I pacchetti servono a orientarti: il preventivo nasce comunque da quello che ti serve davvero, che a volte è meno di quanto pensi.",
  },
  {
    q: "Ci sono costi dopo la consegna?",
    a: "Sì, ogni anno ci sono dominio e hosting, che non dipendono da me. Nel preventivo li trovi indicati chiaramente, così non ci sono sorprese.",
  },
  {
    q: "Potrò aggiornare il sito da solo?",
    a: "Sì, in tutti i casi. Ti mostro come farlo e, se preferisci non pensarci, posso occuparmene io.",
  },
  {
    q: "Mi serve solo un logo, la SEO o una web app.",
    a: (
      <>
        Sono lavori con un preventivo a parte, dopo la consulenza gratuita. Trovi
        cosa include ciascuno nella pagina dei{" "}
        <Link href="/servizi" className="link-draw font-medium text-foreground">
          servizi
        </Link>
        .
      </>
    ),
  },
];

function Voci({ voci, segno }: { voci: Voce[]; segno: "+" | "–" }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {voci.map((v) => (
        <li key={v.text} className="flex flex-col gap-2">
          <span className="flex gap-3 leading-snug">
            <span aria-hidden="true" className="w-3 shrink-0 font-semibold">
              {segno}
            </span>
            <span className="text-foreground-muted">{v.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default async function PacchettiPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <header className="theme-ink container-px pt-[120px] pb-16 sm:pt-[150px] sm:pb-20">
        <p className="text-xs font-semibold tracking-[0.14em] text-foreground-muted uppercase">
          Pacchetti
        </p>
        <h1 className="font-display mt-8 max-w-5xl text-[clamp(3rem,9vw,8rem)] leading-[0.88] font-extrabold tracking-[-0.055em]">
          <AnimatedText text="Pacchetti." />
        </h1>
        <p className="mt-10 max-w-2xl border-t border-border-strong pt-8 text-lg leading-relaxed text-foreground/85 sm:text-xl">
          Tre punti di partenza per capire cosa ti serve, cosa è incluso e
          cosa no. Il prezzo arriva con un preventivo scritto, su misura, dopo
          una consulenza gratuita di 15 minuti.
        </p>
      </header>

      {/* data-hide-whatsapp: su telefono il pulsante WhatsApp coprirebbe le
          liste; qui ogni pacchetto ha già il suo pulsante. */}
      <section aria-label="Pacchetti" data-hide-whatsapp className="theme-paper container-px py-20 sm:py-28">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PACCHETTI.map((p) => (
            <article
              key={p.nome}
              className={`flex flex-col gap-8 border-2 p-6 sm:p-8 ${
                p.evidenza ? "border-foreground" : "border-border-strong"
              }`}
            >
              <div className="flex flex-col gap-3">
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                  {p.nome}
                </h2>
                <p className="leading-relaxed text-foreground-muted">{p.perChi}</p>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-semibold tracking-[0.12em] uppercase">Incluso</h3>
                <Voci voci={p.include} segno="+" />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-semibold tracking-[0.12em] uppercase">Non incluso</h3>
                <Voci voci={p.esclude} segno="–" />
              </div>
              {/* Ogni pacchetto ha la sua azione: i contatti si aprono con
                  il pacchetto già scritto nel messaggio. */}
              <Button
                href={`/contatti?pacchetto=${p.slug}`}
                variant={p.evidenza ? "primary" : "secondary"}
                arrow
                aria-label={`Parliamone: ${p.nome}`}
                className="mt-auto w-full justify-between"
              >
                Parliamone
              </Button>
            </article>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-foreground-muted">
          Per capire cosa fa salire o scendere il prezzo di un sito, ho scritto
          un articolo:{" "}
          <Link href="/blog/quanto-costa-un-sito-web" className="link-draw font-medium text-foreground">
            quanto costa un sito web
          </Link>
          . E uno su{" "}
          <Link href="/blog/quanto-tempo-fare-sito-web" className="link-draw font-medium text-foreground">
            quanto tempo serve per fare un sito
          </Link>
          .
        </p>
      </section>

      <section
        aria-labelledby="faq-preventivo"
        className="theme-ink container-px grid grid-cols-1 gap-10 py-20 sm:py-28 lg:grid-cols-12 lg:gap-6"
      >
        <h2
          id="faq-preventivo"
          className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-bold tracking-[-0.04em] lg:col-span-4"
        >
          Domande sul preventivo.
        </h2>
        <div className="border-b border-border-strong lg:col-span-7 lg:col-start-6">
          {FAQ.map((faq) => (
            <details key={faq.q} className="group border-t border-border-strong">
              <summary
                data-cursor="link"
                className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold transition-colors hover:text-accent [&::-webkit-details-marker]:hidden"
              >
                <span>{faq.q}</span>
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center border border-foreground text-xl leading-none transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-foreground group-open:text-background"
                >
                  +
                </span>
              </summary>
              <div className="max-w-2xl pb-7 leading-relaxed text-foreground-muted">{faq.a}</div>
            </details>
          ))}
        </div>
      </section>

      <ClosingCta
        title="Vuoi un preventivo preciso?"
        text="Parti dalla consulenza gratuita: 15 minuti, senza impegno. Ti dico quale pacchetto ti serve e ricevi un preventivo scritto."
        contactPhone={settings.contact_phone}
      />
    </>
  );
}
