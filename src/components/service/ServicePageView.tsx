import Link from "next/link";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { WorkGrid } from "@/components/project/WorkGrid";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { normalizeHeadings } from "@/lib/html";
import { serviceJsonLd } from "@/lib/seo";
import type { BlogPost, Project, ServicePage } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { LETTURE_SERVIZI, SERVIZI_EXTRA } from "@/content/servizi";

/**
 * Pagina di un servizio. Usata sia dalla pagina pubblica sia
 * dall'anteprima in /admin, così la bozza si vede esattamente come
 * apparirà online. Sezioni a colori alterni come la homepage: apertura,
 * testi su carta (titolo a sinistra, testo a destra), domande frequenti,
 * esempi reali e chiusura con il contatto.
 */
export function ServicePageView({
  service: original,
  projects,
  posts = [],
  contactPhone,
}: {
  service: ServicePage;
  projects: Project[];
  /** Articoli pubblicati: da qui si prendono le letture collegate. */
  posts?: BlogPost[];
  contactPhone?: string;
}) {
  const letture = (LETTURE_SERVIZI[original.slug] ?? [])
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));
  // Scheda specifica del servizio (src/content/servizi.ts): sostituisce i
  // blocchi generici e le FAQ ripetute tra le pagine.
  const extra = SERVIZI_EXTRA[original.slug];
  const service: ServicePage = extra
    ? {
        ...original,
        content_blocks: original.content_blocks.filter(
          (b) => !extra.sostituisce.includes(b.heading.trim()),
        ),
        faqs: extra.faqs ?? original.faqs,
      }
    : original;
  const areas = service.area_served
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd(service)),
        }}
      />

      <header className="theme-ink container-px pt-[120px] pb-16 sm:pt-[136px] sm:pb-24">
        <nav aria-label="Percorso" className="text-xs font-semibold tracking-[0.12em] text-foreground-muted uppercase">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="link-draw hover:text-foreground">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/servizi" className="link-draw hover:text-foreground">
                Servizi
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              {service.title}
            </li>
          </ol>
        </nav>

        <div className="mt-10 sm:mt-14">
          <h1 className="font-display max-w-5xl text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92] font-bold tracking-[-0.045em] text-balance">
            <AnimatedText text={service.title} />
          </h1>
        </div>

        {service.intro || areas.length ? (
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-border-strong pt-8 sm:mt-16 lg:grid-cols-12 lg:gap-6">
            {service.intro ? (
              <p className="max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl lg:col-span-7">
                {service.intro}
              </p>
            ) : null}
            {areas.length ? (
              <p className="text-sm leading-relaxed text-foreground-muted lg:col-span-4 lg:col-start-9">
                <span className="mb-1 block text-xs font-semibold tracking-[0.12em] text-foreground uppercase">
                  Dove
                </span>
                {areas.join(", ")} e da remoto in tutta Italia
              </p>
            ) : null}
          </div>
        ) : null}

        {/* Azione subito sotto l'introduzione, senza arrivare in fondo. */}
        <Button href="/contatti" size="lg" arrow className="mt-10 w-full justify-between sm:w-max">
          Prima consulenza gratuita
        </Button>
      </header>

      {extra ? (
        <section
          aria-labelledby="in-breve"
          className="theme-paper container-px py-20 sm:py-28"
        >
          <h2
            id="in-breve"
            className="font-display mb-12 text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-bold tracking-[-0.04em] sm:mb-16"
          >
            In breve.
          </h2>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3">
            <div className="flex flex-col gap-3 border-t-2 border-foreground pt-5">
              <dt className="text-xs font-semibold tracking-[0.12em] uppercase">A chi serve</dt>
              <dd className="leading-relaxed text-foreground-muted">{extra.perChi}</dd>
            </div>
            <div className="flex flex-col gap-3 border-t-2 border-foreground pt-5">
              <dt className="text-xs font-semibold tracking-[0.12em] uppercase">Cosa include</dt>
              <dd>
                <ul className="flex flex-col gap-2 leading-snug text-foreground-muted">
                  {extra.include.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 bg-foreground" />
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="flex flex-col gap-3 border-t-2 border-foreground pt-5">
              <dt className="text-xs font-semibold tracking-[0.12em] uppercase">Cosa ottieni</dt>
              <dd className="leading-relaxed text-foreground-muted">{extra.ottieni}</dd>
            </div>
          </dl>
        </section>
      ) : null}

      {extra?.processo?.length ? (
        <section
          aria-labelledby="come-lavoro"
          className="theme-ink container-px py-20 sm:py-28"
        >
          <h2
            id="come-lavoro"
            className="font-display mb-12 text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-bold tracking-[-0.04em] sm:mb-16"
          >
            Come lavoro.
          </h2>
          <ol className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
            {extra.processo.map((step, i) => (
              <li key={step.titolo} className="flex flex-col gap-3 border-t border-border-strong pt-5">
                <span className="font-display text-sm font-semibold text-foreground-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.02em]">{step.titolo}</h3>
                <p className="leading-relaxed text-foreground-muted">{step.testo}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {service.content_blocks.length ? (
        <div className="theme-paper container-px py-20 sm:py-28">
          {service.content_blocks.map((block, i) => (
            <section
              key={i}
              className="grid grid-cols-1 gap-4 border-t border-border-strong py-10 first:border-t-0 first:pt-0 last:pb-0 sm:py-14 lg:grid-cols-12 lg:gap-6"
            >
              <div className="flex flex-col gap-3 lg:col-span-4">
                {extra?.processo?.length ? null : (
                  <span className="font-display text-sm font-semibold text-foreground-muted tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <h2 className="font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-balance sm:text-3xl">
                  {block.heading}
                </h2>
              </div>
              <div
                className="prose-editor max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg lg:col-span-7 lg:col-start-6"
                dangerouslySetInnerHTML={{ __html: normalizeHeadings(block.body) }}
              />
            </section>
          ))}
        </div>
      ) : null}

      {service.faqs.length ? (
        <section className="theme-ink container-px grid grid-cols-1 gap-10 py-20 sm:py-28 lg:grid-cols-12 lg:gap-6">
          <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-bold tracking-[-0.04em] lg:col-span-4">
            Domande frequenti.
          </h2>
          <div className="border-b border-border-strong lg:col-span-7 lg:col-start-6">
            {service.faqs.map((faq, i) => (
              <details key={i} className="group border-t border-border-strong">
                <summary
                  data-cursor="link"
                  className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold transition-colors hover:text-accent [&::-webkit-details-marker]:hidden"
                >
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center border border-foreground text-xl leading-none transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-foreground group-open:text-background"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 leading-relaxed whitespace-pre-line text-foreground-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      ) : null}

      {projects.length ? (
        <section className="theme-paper container-px py-20 sm:py-28">
          <h2 className="font-display mb-12 text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-bold tracking-[-0.04em] sm:mb-16">
            Alcuni lavori.
          </h2>
          <WorkGrid projects={projects} showNew={false} />
        </section>
      ) : null}

      {letture.length ? (
        <section
          aria-labelledby="da-leggere"
          className="theme-ink container-px grid grid-cols-1 gap-10 py-20 sm:py-28 lg:grid-cols-12 lg:gap-6"
        >
          <h2
            id="da-leggere"
            className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-bold tracking-[-0.04em] lg:col-span-4"
          >
            Da leggere.
          </h2>
          <ul className="border-b border-border-strong lg:col-span-7 lg:col-start-6">
            {letture.map((post) => (
              <li key={post.slug} className="border-t border-border-strong">
                <Link
                  href={`/blog/${post.slug}`}
                  data-cursor="link"
                  className="group flex items-start justify-between gap-6 py-6"
                >
                  <span className="flex flex-col gap-2">
                    <span className="text-lg font-semibold transition-colors group-hover:text-accent">
                      {post.title}
                    </span>
                    <span className="max-w-2xl leading-relaxed text-foreground-muted">
                      {post.excerpt}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-9 shrink-0 items-center justify-center border border-foreground text-lg leading-none transition-[transform,background-color,color] duration-300 group-hover:translate-x-1 group-hover:bg-foreground group-hover:text-background"
                  >
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <ClosingCta
        title="Parliamo del tuo progetto."
        text="La prima consulenza è gratuita: 15 minuti, senza impegno, per raccontarmi cosa ti serve. Ti dico come lo farei."
        contactPhone={contactPhone}
      />
    </article>
  );
}
