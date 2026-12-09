/**
 * Schede "Risultati" dei progetti, mostrate nella pagina del progetto
 * sotto i testi. Solo fatti già scritti nel progetto o confermati da
 * Cosimo: dove manca un'informazione c'è un campo "todo" con la domanda
 * precisa, che compare sul sito come segnaposto giallo finché non si
 * sostituisce col testo vero.
 */
export interface CaseStudyField {
  text?: string;
  todo?: string;
}

export interface CaseStudy {
  obiettivo: CaseStudyField;
  realizzato: string[];
  /** Facoltativo: senza testo la riga non compare. */
  primaDopo?: CaseStudyField;
  risultato: CaseStudyField & {
    /** Numero in evidenza, solo se vero e verificabile. */
    numero?: string;
  };
}

export const CASI_STUDIO: Record<string, CaseStudy> = {
  "gymbo-2": {
    obiettivo: {
      text: "Mettere in un'unica app allenamento, alimentazione e misure del corpo, e farla funzionare anche quando in palestra la rete sparisce.",
    },
    realizzato: [
      "Esperienza utente, interfaccia e logica dell'app, da zero",
      "Funzionamento senza connessione, con sincronizzazione appena torna la rete",
      "Piano alimentare, misure del corpo e report incrociato in PDF",
      "Privacy fin dall'inizio: dati in Europa, esportazione ed eliminazione dell'account",
      "Test automatici sui percorsi più importanti prima di ogni aggiornamento",
    ],
    primaDopo: {
      text: "Prima: nel primo Gymbo l'allenamento era al centro, ma alimentazione e progressi del corpo restavano scollegati. Dopo: tre cose che di solito vivono in tre app diverse, insieme e incrociate.",
    },
    risultato: {
      numero: "60",
      text: "utenti usano Gymbo 2.0.",
    },
  },
  "laboratorio-88": {
    obiettivo: {
      text: "Un sito che comunicasse competenza senza risultare pesante, e che lo studio potesse aggiornare da solo con i nuovi progetti, senza dipendere dallo sviluppatore.",
    },
    realizzato: [
      "Struttura, interfaccia e sviluppo dell'intero sito",
      "Impostazione dark con sezioni chiare e scure alternate, tipografia bold",
      "Gestione dei progetti in autonomia",
      "Performance curate anche con video e immagini ad alta risoluzione",
      "SEO tecnica on-page",
    ],
    risultato: {
      text: "Lo studio aggiunge e aggiorna i propri progetti da solo, e il sito resta sempre aggiornato.",
    },
  },
  "sette-note-romane": {
    obiettivo: {
      text: "Tenere insieme in modo leggibile concorsi nazionali, coro, eventi e premi, perché un genitore, un insegnante o un musicista trovassero quello che cercano in meno di tre clic.",
    },
    realizzato: [
      "Architettura dei contenuti: tre concorsi distinti, coro, eventi, premi",
      "Design e sviluppo del nuovo sito",
      "SEO on-page: struttura dei titoli, meta description, velocità di caricamento",
      "Consulenza sulla comunicazione digitale",
      "Formazione dedicata al team dell'associazione",
    ],
    primaDopo: {
      text: "Prima: il sito precedente non riusciva a tenere insieme tutte le attività in modo leggibile. Dopo: una sezione per ogni attività, ciascuna raggiungibile dal menu.",
    },
    risultato: {
      text: "L'associazione gestisce il sito in completa autonomia, grazie alla formazione fatta insieme.",
    },
  },
  "brenda-pretorius": {
    obiettivo: {
      text: "Raccontare trent'anni di carriera su tre livelli, l'artista, la formatrice e la presidente dell'associazione, senza che diventasse un curriculum lungo tre pagine.",
    },
    realizzato: [
      "Architettura dei contenuti: biografia artistica, percorso formativo, associazione, galleria",
      "Impostazione editoriale, tono caldo ma professionale",
      "Progettazione e sviluppo del sito",
      "Ottimizzazione SEO",
      "Galleria di foto e video aggiornabile dalla cliente",
    ],
    risultato: {
      text: "La cliente aggiorna il sito da sola, compresa la galleria di foto e video, che arricchisce nel tempo.",
    },
  },
};
