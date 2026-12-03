/**
 * Sistema la gerarchia dei titoli nel contenuto ricco (articoli, blocchi
 * progetto). La pagina ha già il suo h1 (il titolo), quindi:
 * - un h1 incollato nel testo diventa h2;
 * - se il testo non ha nessun h2 ma usa h3 (succede incollando da altre
 *   fonti), gli h3 diventano h2 e gli h4 diventano h3, così i titoletti
 *   non saltano un livello e prendono lo stile dei titoli di sezione.
 * Inoltre i link interni si aprono nella stessa scheda (vedi sotto).
 */
export function normalizeHeadings(html: string) {
  let out = html.replace(/<(\/?)h1(\s|>)/gi, "<$1h2$2");
  if (!/<h2[\s>]/i.test(out) && /<h3[\s>]/i.test(out)) {
    out = out
      .replace(/<(\/?)h3(\s|>)/gi, "<$1h2$2")
      .replace(/<(\/?)h4(\s|>)/gi, "<$1h3$2");
  }
  return sameTabInternalLinks(out);
}

/**
 * L'editor dell'admin aggiunge target="_blank" a ogni link. Va bene per i
 * siti esterni, ma un link a un'altra pagina di questo sito deve aprirsi
 * nella stessa scheda.
 */
export function sameTabInternalLinks(html: string) {
  return html.replace(/<a\s[^>]*>/gi, (tag) => {
    const href = tag.match(/href="([^"]*)"/i)?.[1] ?? "";
    const internal =
      (href.startsWith("/") && !href.startsWith("//")) ||
      href.startsWith("#") ||
      /^https?:\/\/(www\.)?cosimopatronella\.it(\/|$)/i.test(href);
    if (!internal) return tag;
    return tag
      .replace(/\s+target="[^"]*"/i, "")
      .replace(/\s+rel="noopener noreferrer"/i, "");
  });
}
