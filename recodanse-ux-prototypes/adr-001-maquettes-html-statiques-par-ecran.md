# ADR-001 — Les prototypes UX de ReCoDanse sont des maquettes HTML statiques autonomes, organisées par écran avec variants

- **Statut** : accepté (proposition)
- **Date** : 2025-12-06
- **Décideurs** : équipe ReCoDanse (prototype UX)
- **Dossier concerné** : `recodanse-ux-prototypes/`

## Contexte et problème

Après l'audit de recodanse.fr (`audit.md`), il fallait proposer des améliorations concrètes de l'UX mobile (390 px) : accueil, bibliothèque de passages, calendrier des cours, atelier de révision (ralenti, boucle, file de séance), compte/stockage et partage. La question était : **sous quel format livrer ces propositions pour qu'elles soient évaluables, itérables et traçables ?**

Contraintes identifiées :

- Les propositions doivent être **explorables immédiatement** (ouvrir un fichier, cliquer) sans installation ni build.
- Chaque écran clé doit proposer **plusieurs variants** (≥ 2, 4 pour l'atelier) pour comparer des directions d'UX.
- Les itérations doivent rester **traçables** : la boucle de critique (`plan-taches.md`, T8 → T8bis…) génère des tâches et des corrections documentées.
- Le résultat doit servir de **source de vérité visuelle** pour un futur développement applicatif, sans préjuger de la stack technique finale.

## Options envisagées

1. **Maquettes statiques dans un outil de design (Figma, etc.)** — forte fidélité visuelle, mais dépend d'un outil externe, moins directement cliquable en démo, et la critique itérative y est moins traçable en texte.
2. **Prototype dans le code applicatif (React Native / web app)** — fidèle au produit final, mais coûteux : chaque variant d'écran devient du code à maintenir, et la phase d'exploration UX en pâtit.
3. **Maquettes HTML statiques autonomes par écran, sans framework ni build** (option retenue) — chaque dossier `NN-ecran/` contient un ou plusieurs fichiers `.html` 390 px cliquables, un `README.md` avec GIF animé du variant, et les parcours sont documentés dans `ux-scenarios.md`.

## Décision

On retient l'**option 3** : des maquettes HTML statiques autonomes, organisées **par écran** (`01-accueil/` … `07-impeccable-atelier/`), avec **variants nommés A/B/C…**, un `index.html` comme point d'entrée, et une boucle de critique auto-génératrice documentée dans `plan-taches.md`.

Règles dérivées :

- Un dossier par écran ; un fichier HTML par variant ; un README + GIF par dossier.
- Format mobile fixe **390 px**, cibles tactiles ≥ 44 px, contraste AA, icônes SVG uniques, `focus-visible` et `prefers-reduced-motion` systématiques (rétrofit T19).
- Toute maquette passe par la **critique/audit obligatoire (T8)** avant d'être considérée comme terminée.
- Les maquettes sont des **propositions de design**, pas du code produit : elles ne figent pas la stack technique de l'application.

## Conséquences

### Positif

- Démonstration cliquable immédiate (ouvrir `index.html`), y compris hors ligne.
- Comparaison rapide des variants côte à côte ; la critique (rubric Nielsen, personae) s'appuie sur des écrans réels.
- Itérations traçables en texte (Markdown) dans le dépôt, versionnées avec le reste du projet.
- Rétrofit accessibilité (T19) applicable mécaniquement à toutes les maquettes (tokens CSS communs).

### Négatif / risques

- Les maquettes HTML ne prouvent pas la faisabilité technique (performance vidéo, caméra, stockage cloud) : un pont vers le développement restera nécessaire.
- Risque de divergence entre maquettes et application si elles ne sont pas tenues à jour ; mitigé par le fait que ce dossier reste un référentiel de design, pas du code shipping.
- Le format 390 px fixe ne couvre pas les autres tailles d'écran.

## Références

- `audit.md` — audit UX de recodanse.fr et propositions initiales
- `ux-scenarios.md` — 7 scénarios utilisateurs + diagrammes Mermaid
- `plan-taches.md` — boucle de critique T8/T8bis et historique des itérations
- `design-impeccable.md` / `critique-impeccable.md` — tokens, skill « impeccable » et rapport de critique
