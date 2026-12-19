// Questions fréquentes de l'accueil. Chaque réponse s'appuie sur src/data/ ou
// sur un texte déjà validé du site ; les chiffres sont calculés, jamais recopiés.
import tarifs from '../data/tarifs.json';
import horaires from '../data/horaires.json';
import programmes from '../data/programmes.json';
import club from '../data/club.json';
import { listeFr } from './horaire';

export interface QR { q: string; r: string; html?: string }

const prog = (cle: string) => programmes.liste.find((p) => p.cle === cle)!;
const lien = (cle: string) => `<a href="${prog(cle).url}">${prog(cle).nom}</a>`;

/** « deux fois par semaine (trois pour le judo Compétitifs) », calculé sur l'horaire. */
function frequence() {
  const enfants = ['karate', 'judo', 'ninjas'];
  const compte = new Map<string, number>();
  for (const j of horaires.jours)
    for (const c of j.cours)
      if (enfants.includes(c.discipline)) {
        const k = `${c.discipline}|${c.niveau}`;
        compte.set(k, (compte.get(k) ?? 0) + 1);
      }
  const mots = ['zéro', 'une', 'deux', 'trois', 'quatre', 'cinq'];
  const freq = new Map<number, number>();
  for (const n of compte.values()) freq.set(n, (freq.get(n) ?? 0) + 1);
  const usuel = [...freq.entries()].sort((a, b) => b[1] - a[1])[0][0];
  const labels = horaires.disciplines as Record<string, { label: string }>;
  const exceptions = [...compte.entries()]
    .filter(([, n]) => n !== usuel)
    .map(([k, n]) => {
      const [d, niv] = k.split('|');
      return `${mots[n] ?? n} pour le ${labels[d].label.toLowerCase()} ${niv}`;
    });
  return `${mots[usuel] ?? usuel} fois par semaine${exceptions.length ? ` (${exceptions.join(', ')})` : ''}`;
}

export function faqAccueil(): QR[] {
  const annuel = tarifs.plans.find((p) => p.id === 'ANNUEL')!;
  const trimestriel = tarifs.plans.find((p) => p.id === 'TRIMESTRIEL')!;
  const parSemaine = Math.round(annuel.prix / tarifs.semainesEntrainementParAn);
  const ninjas = prog('ninjas');

  return [
    {
      q: 'À partir de quel âge mon enfant peut-il commencer ?',
      r: `Dès 4 ans avec le programme ${ninjas.nom} (${ninjas.ages}). Le karaté et le judo sont offerts dès 6 ans.`,
      html: `Dès 4 ans avec le programme ${lien('ninjas')} (${ninjas.ages}). Le ${lien('karate').replace('>Karaté<', '>karaté<')} et le ${lien('judo').replace('>Judo<', '>judo<')} sont offerts dès 6 ans.`,
    },
    {
      q: "Comment se passe le cours d'essai gratuit ?",
      r: "Vous remplissez le formulaire, un membre de l'équipe vous rappelle pour proposer un créneau, puis votre enfant fait un vrai cours avec le groupe et les coachs. Sans frais et sans engagement : vous décidez après.",
    },
    {
      q: 'Combien de cours par semaine ?',
      r: `Chaque groupe d'enfants s'entraîne ${frequence()}. Le détail est dans l'horaire ci-dessus.`,
    },
    {
      q: 'Combien ça coûte ?',
      r: `${annuel.prix} $ pour 12 mois, soit environ ${parSemaine} $ par semaine d'entraînement, ou ${trimestriel.prix} $ pour 3 mois. Taxes incluses. ${tarifs.rabaisFamille.texte} ${tarifs.notes[1]}`,
    },
    {
      q: "Faut-il s'engager pour l'année ?",
      r: `Non. Le forfait de 3 mois (${trimestriel.prix} $) se paie en un versement ; celui de 12 mois (${annuel.prix} $) permet des versements. Le premier versement se fait à l'inscription, après l'essai gratuit.`,
    },
    {
      q: 'Que doit apporter mon enfant au premier cours ?',
      r: "Une tenue de sport, une bouteille d'eau et une serviette. Arrivez 10 minutes d'avance.",
    },
    {
      q: 'Les parents peuvent-ils assister aux cours ?',
      r: "Pour que les enfants restent concentrés, les parents n'assistent pas aux cours réguliers. Vous êtes bienvenus pour un paiement ou une question, et aux passages de grade pour voir la progression de votre enfant.",
    },
    {
      q: 'Loisir ou compétition ?',
      r: `Les deux. Chaque groupe est bâti autour de l'âge et du niveau de votre enfant. Le CSHP est affilié à ${listeFr(club.federations)} : ceux qui le souhaitent peuvent viser les circuits officiels dès que leur niveau le permet.`,
    },
  ];
}

export function schemaFaq(faq: QR[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.r } })),
  };
}
