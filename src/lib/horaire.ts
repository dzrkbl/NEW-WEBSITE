// Petites aides de lecture de horaires.json, pour écrire « le lundi et le
// vendredi à 17 h » sans jamais recopier un horaire en dur (règle n° 1).
import horaires from '../data/horaires.json';

export const heureFr = (h: string) => h.replace(':00', ' h').replace(':', ' h ');

export const listeFr = (l: string[]) =>
  l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} et ${l.at(-1)}`;

/** Cours d'une discipline (et éventuellement d'un niveau), jour par jour. */
export function coursDe(discipline: string, niveau?: string) {
  return horaires.jours
    .map((j) => ({
      jour: j.jour.toLowerCase(),
      cours: j.cours.filter((c) => c.discipline === discipline && (!niveau || c.niveau === niveau)),
    }))
    .filter((j) => j.cours.length > 0);
}

/** « le lundi à 17 h et le vendredi à 17 h » */
export function phraseCours(discipline: string, niveau?: string) {
  return listeFr(coursDe(discipline, niveau).map((j) => `le ${j.jour} à ${listeFr(j.cours.map((c) => heureFr(c.heure)))}`));
}

/** Niveaux distincts d'une discipline, dans l'ordre de l'horaire. */
export function niveauxDe(discipline: string) {
  return [...new Set(coursDe(discipline).flatMap((j) => j.cours.map((c) => c.niveau)))];
}
