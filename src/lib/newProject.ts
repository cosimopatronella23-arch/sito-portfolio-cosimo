import type { Project } from "./types";

/**
 * Progetto con l'etichetta "Nuovo": il più recente per anno del lavoro (poi
 * per data di inserimento), solo se è dell'anno in corso e aggiunto negli
 * ultimi 60 giorni. Così un lavoro vecchio caricato da poco non passa per
 * nuovo.
 */
export function newestRecentProjectId(projects: Project[]): string | null {
  const newest = [...projects].sort(
    (a, b) => b.year - a.year || b.created_at.localeCompare(a.created_at),
  )[0];
  if (!newest || newest.year !== new Date().getFullYear()) return null;
  const days = (Date.now() - new Date(newest.created_at).getTime()) / 864e5;
  return days < 60 ? newest.id : null;
}
