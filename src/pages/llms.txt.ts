// /llms.txt : résumé du club en texte simple pour les assistants IA
// (format proposé sur llmstxt.org). Généré depuis src/data/ : aucun prix,
// horaire ou coordonnée en dur (règle n° 1). Aucun moteur ne confirme lire ce
// fichier pour ses recommandations : c'est un pari gratuit, pas un levier SEO.
import type { APIRoute } from 'astro';
import club from '../data/club.json';
import tarifs from '../data/tarifs.json';
import programmes from '../data/programmes.json';
import { phraseCours, niveauxDe, listeFr } from '../lib/horaire';
import { faqAccueil } from '../lib/faq';

const resumes: Record<string, string> = {
  ninjas: 'initiation ludique au judo et au karaté : motricité, souplesse, coordination, discipline',
  karate: 'technique, respect et dépassement de soi, du loisir à la compétition provinciale',
  judo: 'chutes, projections et contrôle, du groupe Introduction au groupe Compétitifs',
  kickboxing: 'cardio, tonus et autodéfense entre femmes, tous niveaux, débutantes bienvenues',
};

export const GET: APIRoute = ({ site }) => {
  const url = (chemin: string) => new URL(chemin, site).href;
  const a = club.adresse;
  const prog = programmes.liste;

  const horaire = prog.flatMap((p) => {
    const niveaux = p.cle === 'kickboxing' ? [] : niveauxDe(p.cle);
    return niveaux.length
      ? niveaux.map((n) => `- ${p.nom}, ${n} : ${phraseCours(p.cle, n)}`)
      : [`- ${p.nom} : ${phraseCours(p.cle)}`];
  });

  const texte = `# ${club.nom} (${club.sigle})

> Club de karaté et de judo pour enfants, ados et adultes au ${a.rue}, ${a.quartier}, ${a.ville} (${a.province}). Fondé en ${club.fondation}, affilié à ${listeFr(club.federations)}. Programme dès 4 ans. Premier cours gratuit et sans engagement.

## Coordonnées

- Adresse : ${a.rue}, ${a.ville} (${a.province}) ${a.codePostal}
- Téléphone : ${club.telephone}
- Courriel : ${club.courriel}
- Heures d'ouverture : ${club.heures.map((h) => `${h.jours.toLowerCase()} ${h.plage}`).join(' ; ')}
- Essai gratuit : ${url('/#essai')}

## Programmes

${prog.map((p) => `- [${p.nom}](${url(p.url)}) (${p.ages}) : ${resumes[p.cle]}`).join('\n')}

## Horaire des cours

${horaire.join('\n')}

## Tarifs (karaté, judo et Ninjas U8)

${tarifs.plans.map((p) => `- ${p.nom} (${p.periode}) : ${p.prix} ${tarifs.devise}, taxes incluses`).join('\n')}
- ${tarifs.rabaisFamille.texte.replace(/\.$/, '')} : ${tarifs.rabaisFamille.pct} %
- Le premier cours est gratuit.

## Questions fréquentes

${faqAccueil()
  .map((f) => `### ${f.q}\n\n${f.r.replace("l'horaire ci-dessus", "l'horaire plus haut")}`)
  .join('\n\n')}

## Judo : club affilié à Judo Québec

- Nom officiel : ${club.judoQuebec.nom} (club ${club.judoQuebec.code})
- Niveaux : ${listeFr(niveauxDe('judo'))}, du loisir à la compétition
- Dès 6 ans ; les 4 à 8 ans s'initient au judo et au karaté avec Ninjas U8
- [Fiche Judo Québec](${club.judoQuebec.fiche})

## Liens officiels

- [Site web](${url('/')})
- [Facebook](${club.reseaux.facebook})
- [Instagram](${club.reseaux.instagram})
`;

  // BOM UTF-8 : Hostinger sert les .txt sans charset (AddCharset y est ignoré) ;
  // sans lui, les accents s'affichent en « Ã© ».
  return new Response('\uFEFF' + texte, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
