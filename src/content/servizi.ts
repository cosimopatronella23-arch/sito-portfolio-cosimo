import type { ServiceFaq } from "@/lib/types";

/**
 * Parte strutturata delle pagine servizio: "in breve", processo e domande
 * frequenti specifiche per ciascun servizio. Si somma ai testi modificabili
 * da /admin: i blocchi elencati in "sostituisce" (es. il vecchio "Come
 * lavoro", uguale su più pagine) non vengono mostrati, perché qui c'è la
 * versione specifica. Le FAQ di questo file prendono il posto di quelle
 * salvate in /admin per lo stesso servizio.
 *
 * Testi ricavati solo da quello che c'è già sul sito. 
 */
export interface ServiceExtra {
  perChi: string;
  include: string[];
  ottieni: string;
  processo?: { titolo: string; testo: string }[];
  faqs?: ServiceFaq[];
  /** Titoli dei blocchi /admin da non mostrare (sostituiti da questa scheda). */
  sostituisce: string[];
}

const CONSULENZA =
  "Una prima consulenza gratuita di 15 minuti, senza impegno: mi racconti il progetto e capiamo cosa ti serve davvero.";

export const SERVIZI_EXTRA: Record<string, ServiceExtra> = {
  "realizzazione-siti-web": {
    perChi:
      "A professionisti, artisti, associazioni culturali e piccole aziende che vogliono un sito fatto per loro, non un tema comprato e riempito. Anche a chi ha già un sito che non funziona come vorrebbe.",
    include: [
      "Analisi di obiettivi, pubblico e contenuti",
      "Architettura delle pagine e dei percorsi",
      "Design pensato prima di tutto per lo smartphone",
      "Sviluppo su WordPress o codice su misura",
      "E-commerce, quando serve vendere online",
      "SEO di base, velocità e accessibilità dalla prima versione",
    ],
    ottieni:
      "Un sito su misura, veloce, leggibile su ogni schermo e già ottimizzato per Google, che puoi aggiornare da solo. Ti mostro come gestirlo e resto disponibile anche dopo la consegna.",
    // Stesse quattro fasi (e stessi nomi) di "Come lavoro" in homepage.
    processo: [
      { titolo: "Consulenza", testo: CONSULENZA },
      {
        titolo: "Progetto",
        testo:
          "Definisco pagine e percorsi partendo da chi visiterà il sito, poi disegno l'interfaccia prima per il telefono, poi per tablet e computer.",
      },
      {
        titolo: "Sviluppo",
        testo:
          "Su WordPress o con codice su misura, in base al progetto: veloce, accessibile, aggiornabile da te.",
      },
      {
        titolo: "Online e oltre",
        testo:
          "Prima della pubblicazione controllo il sito su telefono, tablet e computer, poi ti mostro come aggiornarlo e resto disponibile anche dopo la consegna.",
      },
    ],
    faqs: [
      {
        question: "Quanto costa?",
        answer:
          "Il prezzo dipende soprattutto da tre cose: quante pagine e contenuti servono, le funzioni richieste (blog, prenotazioni, e-commerce, aree riservate) e se testi e foto sono già pronti o vanno preparati. Dopo la consulenza gratuita di 15 minuti ricevi un preventivo scritto con tutto quello che è incluso e i costi annuali di dominio e hosting, senza voci a sorpresa. Cosa fa salire o scendere il prezzo lo spiego nell'articolo del blog \"Quanto costa un sito web\".",
      },
      {
        question: "Quanto tempo serve?",
        answer:
          "Dipende dalla quantità di contenuti, dalle funzioni richieste e da quanto velocemente arrivano testi e materiali. Le tempistiche le definiamo insieme prima di iniziare, e le rispetto.",
      },
      {
        question: "Potrò modificare il sito da solo?",
        answer:
          "Sì. Ogni sito che realizzo si può aggiornare in autonomia: testi, immagini, articoli, prodotti. Se preferisci non pensarci, posso occuparmene io.",
      },
      {
        question: "Ho già un sito: bisogna rifarlo da zero?",
        answer:
          "Non per forza. Si può partire da quello che c'è: lo guardiamo insieme durante la consulenza e ti dico cosa conviene tenere e cosa rifare.",
      },
      {
        question: "Lavori solo a Roma e in provincia di Taranto?",
        answer:
          "Vivo a Roma e lavoro spesso anche in Puglia, tra Grottaglie e Taranto, dove posso incontrarti di persona. Per tutto il resto d'Italia si lavora benissimo da remoto, con videochiamate e materiali condivisi.",
      },
    ],
    sostituisce: ["Cosa include", "Come lavoro", "Per chi è"],
  },

  "grafica-identita-visiva": {
    perChi:
      "Ad attività, professionisti e associazioni che hanno bisogno di farsi riconoscere con un'immagine coerente: sul sito, sui social e sulla carta.",
    include: [
      "Logo e sue varianti",
      "Palette di colori e scelta dei caratteri",
      "Linee guida essenziali per usare l'identità",
      "Materiali per i social e per la stampa",
    ],
    ottieni:
      "Un'identità semplice da usare ovunque e tutti i file pronti, nei formati per il web e per la stampa, utilizzabili con qualsiasi tipografia o fornitore.",
    processo: [
      {
        titolo: "Ascolto",
        testo:
          "Prima di disegnare: chi sei, a chi ti rivolgi, cosa ti distingue.",
      },
      {
        titolo: "Direzione visiva",
        testo: "Ti propongo una direzione per logo, colori e caratteri.",
      },
      {
        titolo: "Rifinitura",
        testo: "La affiniamo insieme finché non funziona davvero.",
      },
      {
        titolo: "Consegna",
        testo:
          "Ricevi tutti i file pronti all'uso, per il web e per la stampa, con le indicazioni per usarli.",
      },
    ],
    faqs: [
      {
        question: "Quanto costa?",
        answer:
          "Dipende da cosa serve: un logo con le sue varianti è un lavoro, un'identità completa con linee guida e materiali per social e stampa è un altro. Dopo la prima consulenza, che è gratuita, ricevi un preventivo con l'elenco di tutto quello che ti consegno.",
      },
      {
        question: "Posso chiederti solo il logo?",
        answer:
          "Sì. Il logo con le sue varianti si può fare da solo; l'identità completa serve quando vuoi usare la stessa immagine in modo coerente su sito, social e stampa.",
      },
      {
        question: "Mi consegni anche i file originali?",
        answer:
          "Sì: ricevi il logo e i materiali nei formati per il web e per la stampa, così puoi usarli con qualsiasi tipografia o fornitore.",
      },
      {
        question: "Conviene fare identità e sito insieme?",
        answer:
          "Se serve anche il sito, sì: colori, caratteri e tono nascono già pensati per funzionare sullo schermo, e non bisogna farli combaciare dopo.",
      },
    ],
    sostituisce: ["Cosa include", "Come lavoro"],
  },

  seo: {
    perChi:
      "A chi ha un sito che su Google non si trova, a chi lo sta facendo e vuole partire bene, e alle attività locali che devono farsi trovare nella propria città o quartiere.",
    include: [
      "Controllo tecnico: indicizzazione, sitemap, errori, velocità",
      "Titoli, meta description e intestazioni",
      "Dati strutturati per i risultati di ricerca",
      "Google Search Console e Google Analytics",
      "Consigli sui contenuti da scrivere",
      "Profilo dell'attività su Google per la ricerca locale",
    ],
    ottieni:
      "Un quadro chiaro, in parole semplici, di cosa non va e in che ordine intervenire; le correzioni fatte; indicazioni precise per il resto e gli strumenti per vedere i risultati.",
    processo: [
      {
        titolo: "Controllo",
        testo: "Analizzo il sito e come appare oggi su Google.",
      },
      {
        titolo: "Priorità",
        testo:
          "Ti spiego cosa non va, senza gergo, e in che ordine conviene intervenire.",
      },
      {
        titolo: "Interventi",
        testo: "Sistemo quello che si può sistemare subito.",
      },
      {
        titolo: "Indicazioni",
        testo:
          "Ti lascio indicazioni chiare per il resto e gli strumenti per misurare i progressi.",
      },
    ],
    faqs: [
      {
        question: "Quando si vedono i risultati?",
        answer:
          "La SEO richiede tempo: di solito servono settimane per vedere i primi cambiamenti e qualche mese per risultati stabili. Dipende anche da quanto è competitivo il tuo settore.",
      },
      {
        question: "Puoi lavorare su un sito che non hai fatto tu?",
        answer:
          "Sì. Parto da un controllo del sito esistente e ti dico cosa si può migliorare e cosa invece richiederebbe di rifarlo.",
      },
      {
        question: "Quanto costa?",
        answer:
          "Dipende da quanto c'è da fare: un controllo con l'elenco delle priorità è un lavoro piccolo, sistemare un sito con molti problemi richiede di più. Dopo la prima consulenza, che è gratuita, ricevi un preventivo con gli interventi elencati uno per uno.",
      },
    ],
    sostituisce: ["Cosa include", "Come lavoro"],
  },

  "web-app": {
    perChi:
      "A chi ha bisogno di più di un sito: uno strumento che faccia qualcosa, come gestire dati, prenotazioni o attività ricorrenti, e che venga usato davvero.",
    include: [
      "Analisi di cosa deve fare l'app e per chi",
      "Esperienza d'uso e interfaccia",
      "App installabile sul telefono (PWA), senza store",
      "Funzionamento senza connessione, quando serve",
      "Database, accesso utenti e area di amministrazione",
      "Privacy, sicurezza e test automatici",
    ],
    ottieni:
      "Uno strumento su misura, semplice da usare anche quando dietro c'è molta logica, che si installa dal browser e migliora con l'uso reale.",
    processo: [
      {
        titolo: "Il problema",
        testo: "Si parte da cosa va risolto, non dalla lista delle funzioni.",
      },
      {
        titolo: "Prima versione",
        testo: "Definiamo una versione essenziale, con un preventivo preciso.",
      },
      {
        titolo: "Uso reale",
        testo: "La mettiamo in mano a chi la userà ogni giorno.",
      },
      {
        titolo: "Miglioramenti",
        testo:
          "Aggiungiamo solo quello che l'uso dimostra che serve, con test automatici prima di ogni aggiornamento.",
      },
    ],
    sostituisce: ["Cosa include", "Come lavoro"],
  },

  "gestione-siti-formazione": {
    perChi:
      "A chi ha un sito online e non vuole pensarci, a chi vuole imparare a gestirlo da solo e a chi vuole imparare grafica e web design.",
    include: [
      "Aggiornamenti, nuovi contenuti e piccole modifiche",
      "Controlli periodici per tenere il sito in salute",
      "Formazione 1-to-1 costruita sul tuo sito",
      "Articoli, prodotti e magazzino di un e-commerce",
      "Percorsi su misura di grafica e web design",
    ],
    ottieni:
      "Un sito sempre aggiornato senza che tu debba pensarci, oppure l'autonomia per gestirlo da solo. Puoi anche partire dalla gestione e passare alla formazione quando te la senti.",
    faqs: [
      {
        question: "Posso iniziare con la gestione e poi passare alla formazione?",
        answer:
          "Certo. Molti clienti partono affidandomi il sito e, quando se la sentono, imparano a gestire da soli la parte quotidiana.",
      },
      {
        question: "La formazione è individuale?",
        answer:
          "Sì, è uno a uno e costruita sul tuo sito: si impara su quello che userai davvero, non su un esempio generico.",
      },
      {
        question: "La formazione è in presenza o online?",
        answer:
          "Entrambe: online ovunque, oppure di persona a Roma o tra Grottaglie e Taranto.",
      },
      {
        question: "Quanto costa?",
        answer:
          "Dipende da quanto spesso il sito va aggiornato e, per la formazione, da cosa vuoi imparare e in quante ore. Dopo la prima consulenza, che è gratuita, ricevi un preventivo chiaro.",
      },
    ],
    sostituisce: [],
  },
};

/**
 * Articoli del blog collegati a ogni servizio, in ordine di importanza
 * (slug). Compaiono in fondo alla pagina servizio come "Da leggere": danno
 * a chi legge una risposta in più e a Google i collegamenti tra servizio e
 * articoli. Gli articoli non pubblicati vengono saltati da soli.
 */
export const LETTURE_SERVIZI: Record<string, string[]> = {
  "realizzazione-siti-web": [
    "quanto-costa-un-sito-web",
    "quanto-tempo-fare-sito-web",
    "sito-vetrina-o-ecommerce",
    "sito-associazione-culturale",
  ],
  "gestione-siti-formazione": [
    "manutenzione-sito-web-dopo-consegna",
    "quando-rifare-sito-web",
    "banner-cookie-cosa-accetti-davvero",
  ],
  seo: [
    "ia-cambia-ricerca-online-seo-piccolo-sito",
    "quando-rifare-sito-web",
    "sito-web-o-social-media",
  ],
  "grafica-identita-visiva": [
    "apple-prezzo-home-page-comunicazione",
    "sito-web-o-social-media",
  ],
};
