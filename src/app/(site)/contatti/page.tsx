import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/sections/ContactForm";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { getSiteSettings } from "@/lib/data/settings";
import { formatPhone, phoneHref, whatsappHref } from "@/lib/phone";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Contatti e consulenza gratuita",
    description:
      "Scrivimi per il tuo sito web o progetto grafico: prima consulenza gratuita di 15 minuti. Roma, Grottaglie, Taranto e da remoto. Tel. 392 082 4301.",
    path: "/contatti",
  });
}

const linkClass = "link-draw w-max font-medium";

export default async function ContattiPage() {
  const settings = await getSiteSettings();
  const phone = settings.contact_phone;
  const email = settings.contact_email;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${SITE_URL}/contatti`,
    name: "Contatti",
    about: { "@id": `${SITE_URL}/#person` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactForm
        headingLevel="h1"
        className="pt-[120px] pb-24 sm:pt-[150px] sm:pb-32"
        eyebrow="Prima consulenza gratuita"
        title="Contatti."
        text="Raccontami cosa stai costruendo: ti dico come lo farei, senza impegno."
        contactEmail={email}
        contactPhone={phone}
      />

      <section
        aria-labelledby="consulenza"
        className="theme-ink container-px grid grid-cols-1 gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-6"
      >
        <div className="flex flex-col gap-6 lg:col-span-6">
          <h2
            id="consulenza"
            className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.95] font-bold tracking-[-0.04em] text-balance"
          >
            15 minuti, gratis.
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-foreground-muted">
            La prima consulenza dura 15 minuti ed è gratuita e senza impegno:
            mi racconti il progetto e capiamo cosa ti serve davvero, che a
            volte è meno di quanto pensi. Poi, se vuoi, ricevi un preventivo
            scritto con tutto quello che è incluso.
          </p>
          <p className="max-w-xl text-lg leading-relaxed text-foreground-muted">
            Se vuoi farti un&apos;idea prima di sentirci, guarda cosa
            includono i{" "}
            <Link href="/pacchetti" className="link-draw font-medium text-foreground">
              pacchetti
            </Link>
            .
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:col-span-5 lg:col-start-8">
          {email ? (
            <div className="flex flex-col gap-2 border-t border-border-strong pt-4">
              <dt className="text-xs font-semibold tracking-[0.12em] text-foreground-muted uppercase">Email</dt>
              <dd className="break-all">
                <a href={`mailto:${email}`} data-cursor="link" className={linkClass}>{email}</a>
              </dd>
            </div>
          ) : null}
          {phone ? (
            <div className="flex flex-col gap-2 border-t border-border-strong pt-4">
              <dt className="text-xs font-semibold tracking-[0.12em] text-foreground-muted uppercase">Telefono</dt>
              <dd className="flex flex-col gap-1">
                <a href={phoneHref(phone)} data-cursor="link" className={linkClass}>{formatPhone(phone)}</a>
                <a href={whatsappHref(phone)} data-cursor="link" className={linkClass} target="_blank" rel="noopener noreferrer">
                  Scrivimi su WhatsApp
                </a>
              </dd>
            </div>
          ) : null}
          <div className="flex flex-col gap-2 border-t border-border-strong pt-4">
            <dt className="text-xs font-semibold tracking-[0.12em] text-foreground-muted uppercase">Sito</dt>
            <dd>
              <Link href="/" data-cursor="link" className={linkClass}>cosimopatronella.it</Link>
            </dd>
          </div>
          <div className="flex flex-col gap-2 border-t border-border-strong pt-4">
            <dt className="text-xs font-semibold tracking-[0.12em] text-foreground-muted uppercase">Dove</dt>
            <dd className="leading-relaxed">Roma e Puglia, tra Grottaglie e Taranto. Da remoto in tutta Italia.</dd>
          </div>
        </dl>
      </section>
    </>
  );
}
