# Chantier SEO et clarté parents, décembre 2026

Branche `claude/seo-pages-programmes`. Rien n'est en ligne tant que la PR
n'est pas fusionnée (le workflow ne déploie que `main` et
`claude/website-maintenance-redesign-x78nl2`).

## Diagnostic Search Console (18 sept. au 17 déc. 2026)

253 clics, 6 950 impressions, CTR 3,6 %, position moyenne 7,3. Une seule URL
indexable portait toutes les requêtes.

| Requête | Impressions | Position |
|---|---|---|
| combat dojo montreal | 114 | 4,2 |
| judo montreal | 92 | 5,0 |
| judo | 89 | 2,3 |
| judo enfant | 76 | 8,0 |
| kickboxing montreal | 43 | 11,8 |
| karate sportif rosemont | 28 | 9,4 |
| judo pour enfant | 18 | 9,9 |
| karate montreal | 11 | 16,9 |
| arts martiaux montreal | 6 à 14 | 21 à 39 |

Lecture : le judo est déjà visible (positions 2 à 10) sans page dédiée ; le
karaté, le kickboxing et « arts martiaux Montréal » sont loin. D'où les pages
programmes. À remesurer fin janvier 2027 (Performances, filtre Page).

## Ce qui a changé

- 4 pages indexables : `/judo/`, `/karate/`, `/ninjas-u8/`, `/cardio-kickboxing/`
  (gabarit `PageProgramme.astro`, JSON-LD BreadcrumbList + FAQPage).
  Les anciens slugs WordPress `/judo/`, `/karate/`, `/cardio-kickboxing/`
  retrouvent une vraie page ; `/ninja/` et `/kickboxing-pour-femmes-*` sont
  redirigés vers la page correspondante (`.htaccess`).
- Accueil : cartes programmes cliquables, FAQ parents (8 questions, FAQPage),
  coût par semaine de l'annuel (calculé : prix / `semainesEntrainementParAn`),
  horaire Ninjas corrigé (mercredi ET samedi).
- Pied de page : colonne Programmes (maillage interne sur toutes les pages).
- Schema global : `geo` et `hasMap` (coordonnées du brief `cshp-site`).
- CTA « Essai gratuit » visible sur mobile (commit 97a83d4 du 24 août, jamais
  fusionné, réappliqué).
- Formulaire : `source` = `site-judo`, `site-karate`, `site-ninjas`,
  `site-kickboxing` sur les pages programmes.

## Faits repris d'ailleurs que le site : à valider avant fusion

1. FAQ « parents qui assistent » : règle du club telle que décrite par Ilyes
   (pas d'accès pendant les cours, sauf paiement, question, passage de grade).
2. « Tenue de sport, bouteille d'eau, serviette » : liste de l'ancienne page
   judo, étendue à tous les programmes dans la FAQ de l'accueil.
3. Durée 60 min (judo et Ninjas) : ancien site.
4. Coordonnées GPS 45.5876306, -73.5604992 : brief `cshp-site` (mai 2026).
5. « Chaque groupe s'entraîne deux fois par semaine » : calculé depuis
   `horaires.json` (un enfant d'un groupe vient-il bien à ses deux créneaux ?).

## Questions ouvertes (bloquent d'autres pages ou corrections)

- Camp de jour été 2027 et semaine de relâche : dates, prix, âges, heures,
  service de garde. Le dernier contenu connu date de 2025 (6-14 ans, 9 h à
  16 h, garde dès 8 h et après 15 h, 200 $). Pas de page sans données 2027
  (règle n° 2). Les parents cherchent de janvier à mars.
- Parascolaire : écoles desservies, heures, prix.
- Ninjas : critère Groupe 1 / Groupe 2 (âge ?) et âge exact (4-8 / 4-9).
- Âges par créneau (Introduction, Avancés, Compétitifs).
- Dimanche : entraînement privé à 9 h alors que l'ouverture affichée est 10 h.
- Remise en forme du samedi (Hommes, Mixte) : à l'horaire, sans description.
- Cardio-kickboxing : quel tarif ? (les forfaits couvrent karaté, judo, Ninjas).
- Prix du kimono.
- Crédentials des coachs (dan, PNCE, résultats) et photos : la section
  coachs n'a que des initiales.
- Quartier : `club.json` dit Rosemont (décision du 19 août) ; le brief de mai
  et le code postal H1M disent Mercier. À trancher une fois, puis aligner la
  fiche Google à l'identique.

## Mise en ligne (19 décembre 2026)

- PR #4 fusionnée, déployée (`version.txt` : commit 81d13cc). Vérifié en ligne :
  les 4 pages répondent 200, `/ninja/` redirige vers `/ninjas-u8/`.
- Search Console : `sitemap-index.xml` soumis (jamais soumis avant ; les deux
  `sitemap_index.xml` de l'ancien WordPress sont en erreur, à supprimer de la
  liste un jour). Indexation demandée pour les 4 pages.
- Fiche Google (modifs en examen chez Google, jusqu'à 10 min) : catégories
  « Salle de taekwondo » et « Produits et conseils en perte de poids » retirées ;
  taekwondo retiré de la description ; Site Web passé à
  `https://centresportifhp.com/?utm_source=google&utm_campaign=continu&utm_content=fiche-google`.
- **Pas encore corrigé : les heures de la fiche** (lun-ven 17 h à 21 h, mer.
  jusqu'à 19 h 30, sam. 8 h 30 à 11 h 30, dim. fermé) contredisent `club.json`.
  À aligner dès que le propriétaire confirme les vraies heures. Mêmes erreurs
  d'heures sur Waze et Wheree ; MapQuest mentionne encore le taekwondo.
- Le check « Workers Builds » (Cloudflare) échoue sur toutes les branches :
  intégration orpheline, le site est servi par Hostinger.

## llms.txt (31 décembre 2026)

- `/llms.txt` est généré par `src/pages/llms.txt.ts` depuis `src/data/` :
  un changement de prix ou d'horaire s'y répercute au build. Ne pas créer de
  `public/llms.txt` à la main.
- Attente réaliste : Google dit ignorer ce fichier et aucune étude ne le relie
  aux citations dans ChatGPT. Leviers réels : avis Google, fiche Google, pages
  programmes.

## Visibilité dans ChatGPT (tests du 31 décembre 2026, sans compte)

| Question | Rang CSHP | Devant |
|---|---|---|
| Karaté et judo enfants, est de Montréal | 1 | |
| Karaté enfants, Rosemont | 1 | |
| Judo enfants, Montréal (2 essais) | 4 et 4 | Métropolitain, Shidokan, Ippon ou Yushudo |
| BJJ, Rosemont et est de Montréal | absent | Forte JJB (BTT), Alliance, HoMa, Poderoso |

- ChatGPT cite directement `/judo/` : la page passe à « Club de judo », avec le
  numéro de club Judo Québec (C402) et la fréquence par groupe.
- Ce que les clubs devant annoncent et pas nous : judo parent-enfant (3 à 6 ou
  8 ans), sport-études ou concentration-sport. Offre à décider, pas un texte.
- Fiche Judo Québec (`/club/113`) : aucun site web ni description.
- La fiche Google s'affiche « Club de karaté ».
- Refaire les mêmes questions fin janvier 2027.
