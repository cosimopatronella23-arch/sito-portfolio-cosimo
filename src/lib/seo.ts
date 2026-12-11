import type { Metadata } from "next";
import type { BlogPost, Project, ServicePage, SiteSettings } from "./types";
import { formatPhone } from "./phone";
import { PRIMARY_URL } from "./domain";
import { withYear } from "@/lib/year";

/**
 * URL base del sito (canonical, sitemap, robots, dati strutturati). Se il
 * dominio .it venisse abbandonato, qui va messo FALLBACK_URL.
 */
export const SITE_URL = PRIMARY_URL;

export function buildMetadata(input: {
  title: string;
  description: string;
  path: string;
  ogImage?: string | null;
  noindex?: boolean;
  siteName?: string;
}): Metadata {
  const { path, ogImage, noindex, siteName } = input;
  const title = withYear(input.title);
  const description = withYear(input.description);
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: siteName ?? "Cosimo Patronella",
      type: "website",
      locale: "it_IT",
      // Senza immagine la chiave non va proprio scritta: anche "undefined"
      // annullerebbe l'immagine generata dal file opengraph-image della pagina.
      ...(ogImage ? { images: [{ url: ogImage, alt: title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

// Identificativo stabile della Person, riferito (non duplicato) da ogni
// altro JSON-LD del sito: aiuta Google a capire che è sempre la stessa
// entità dietro sito, progetti e articoli.
const PERSON_ID = `${SITE_URL}/#person`;
const BUSINESS_ID = `${SITE_URL}/#attivita`;
const WEBSITE_ID = `${SITE_URL}/#website`;

// Percorso Home > Sezione > Pagina, come già sulle pagine servizio.
function breadcrumb(
  section: { name: string; path: string },
  name: string,
  path: string,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: section.name,
        item: `${SITE_URL}${section.path}`,
      },
      { "@type": "ListItem", position: 3, name, item: `${SITE_URL}${path}` },
    ],
  };
}

export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      projectWork(project),
      breadcrumb(
        { name: "Progetti", path: "/progetti" },
        project.title,
        `/progetti/${project.slug}`,
      ),
    ],
  };
}

function projectWork(project: Project) {
  return {
    "@type": "CreativeWork",
    name: project.title,
    description: project.short_description,
    creator: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Cosimo Patronella",
      url: SITE_URL,
    },
    about: project.category,
    image: project.seo_og_image ?? project.cover_image ?? undefined,
    datePublished: project.created_at,
    dateModified: project.updated_at,
    url: `${SITE_URL}/progetti/${project.slug}`,
  };
}

export function blogPostJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      blogPosting(post),
      breadcrumb(
        { name: "Blog", path: "/blog" },
        post.title,
        `/blog/${post.slug}`,
      ),
    ],
  };
}

function blogPosting(post: BlogPost) {
  return {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Cosimo Patronella",
      url: SITE_URL,
    },
    image: post.seo_og_image ?? undefined,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    inLanguage: "it-IT",
    "@id": `${SITE_URL}/blog/${post.slug}#articolo`,
    publisher: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
  };
}

/**
 * Nome del sito per Google (quello mostrato sopra il link nei risultati).
 * Senza, Google poteva ricavarlo dal dominio *.vercel.app e mostrare
 * "Vercel".
 */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Cosimo Patronella",
    inLanguage: "it-IT",
    alternateName: "cosimopatronella.it",
    url: `${SITE_URL}/`,
    publisher: { "@id": PERSON_ID },
  };
}

export function personJsonLd(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Cosimo Patronella",
    jobTitle: "Web & Graphic Designer",
    url: SITE_URL,
    email: settings.contact_email,
    telephone: settings.contact_phone
      ? formatPhone(settings.contact_phone)
      : undefined,
    vatID: settings.home_content.vat_number || undefined,
    worksFor: { "@id": BUSINESS_ID },
    sameAs: Object.values(settings.social_links),
  };
}

/**
 * L'attività come servizio professionale che lavora in una zona (come la
 * scheda Google: sede a Grottaglie, clienti anche a Roma). Solo dati veri:
 * niente indirizzo inventato, niente stelline (Google ignora le recensioni
 * pubblicate dall'attività su sé stessa).
 */
export function professionalServiceJsonLd(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: "Cosimo Patronella",
    url: SITE_URL,
    email: settings.contact_email,
    telephone: settings.contact_phone
      ? formatPhone(settings.contact_phone)
      : undefined,
    vatID: settings.home_content.vat_number || undefined,
    founder: { "@id": PERSON_ID },
    areaServed: ["Roma", "Taranto", "Grottaglie"].map((name) => ({
      "@type": "City",
      name,
    })),
    knowsAbout: ["Web design", "Graphic design", "SEO", "Web app"],
    sameAs: Object.values(settings.social_links),
  };
}

/**
 * Dati strutturati di una pagina servizio: il servizio (chi lo offre e
 * dove), il percorso Home > Servizi > pagina e, se presenti, le domande
 * frequenti. Tutto ricavato dai contenuti reali della pagina.
 */
export function serviceJsonLd(service: ServicePage) {
  const url = `${SITE_URL}/servizi/${service.slug}`;
  const areas = service.area_served
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.title,
      description: service.excerpt || service.intro,
      url,
      provider: { "@id": PERSON_ID },
      ...(areas.length
        ? { areaServed: areas.map((name) => ({ "@type": "Place", name })) }
        : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Servizi",
          item: `${SITE_URL}/servizi`,
        },
        { "@type": "ListItem", position: 3, name: service.title, item: url },
      ],
    },
  ];

  if (service.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: service.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Pagine elenco (/blog, /progetti): dicono a Google che la pagina è una
 * raccolta e quali pagine contiene, nell'ordine in cui compaiono.
 */
export function collectionJsonLd(input: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  const url = `${SITE_URL}${input.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: input.name,
    description: input.description,
    inLanguage: "it-IT",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: input.items.length,
      itemListElement: input.items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: `${SITE_URL}${item.path}`,
      })),
    },
  };
}
