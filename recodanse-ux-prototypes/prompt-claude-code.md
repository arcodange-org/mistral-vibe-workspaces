# Prompt pour l'agent Claude Code — évolutions UX de recodanse.fr

> Copier-coller ce prompt dans Claude Code, dans le dépôt du site recodanse.fr.

Tu travailles sur **recodanse.fr**, une app web mobile-first pour danseuses/danseurs qui filment leurs cours et les révisent (ralenti + boucle). Un audit UX et des prototypes ont été réalisés dans le dépôt `arcodange-org/mistral-vibe-workspaces`, dossier `recodanse-ux-prototypes/` — lis-les **avant toute modification** :

- `audit.md` : audit du site actuel + critique constructive + personae (pressé, séance structurée, découverte).
- `ux-scenarios.md` : 7 scénarios utilisateur avec diagrammes Mermaid (la bêta ne couvre probablement pas les scénarios 3, 5, 6, 7).
- `critique-impeccable.md` + `design-impeccable.md` : critique rubric (Nielsen, accessibilité) et tokens du skill « impeccable » (pbakaus/impeccable) : icônes SVG uniques (trait 1.8), contraste AA (encre `#2a0d15` sur accent `#ff5c7a`, `--accent2:#7c3aed`), texte secondaire teinté `--muted:#c9a7b1`, cibles tactiles ≥ 44 px, `:focus-visible`, `prefers-reduced-motion`.
- Maquettes HTML de référence (format 390 px) : `01-accueil/` à `07-impeccable-atelier/` — les variants de l'atelier (04–07 et 10–13) sont la spec visuelle de l'écran cœur.

## Ta mission

Implémenter les pistes d'amélioration validées, **par ordre de priorité** :

1. **File de séance plein écran (P0)** — changer de vidéo sans quitter le lecteur (scénario 1). Spec : maquette `04-atelier/05-atelier-rapide.html`. Le changement de vidéo actuel casse la séance : 3–4 taps et perte du plein écran par changement.
2. **Boucle A-B + compteur de répétitions (P0)** — marqueurs A/B sur la timeline, boucle sur l'extrait, objectif de N répétitions puis récap (scénario 2). Spec : `04-atelier/06-atelier-seance.html`.
3. **Onboarding 3 slides + démo sans compte (P1)** — filmer → nommer → réviser, CTA démo à chaque étape (scénario 4). Spec : `01-accueil/01b-accueil-onboarding.html`.
4. **Calendrier → atelier direct (P1)** — chaque jour montre les vidéos de la séance, tap = atelier. Spec : `03-mes-cours/03-mes-cours-calendrier.html` + vue timeline `03b` (scénario 5).
5. **Compte / libération d'espace (P2)** — copie cloud qualité réduite vérifiée lisible avant toute suggestion de suppression ; **l'app ne supprime jamais rien elle-même** (scénario 6). Spec : `05-compte/08-compte-stockage.html`.
6. **Partage d'un extrait A-B (P2)** — le lien partagé embarque nom + plage A-B + vitesse de ralenti, pour réviser à distance (scénario 7). Spec : `06-partage/09-partage.html`.
7. **Entraînement guidé + self-cam (P3)** — compte à rebours, paliers 0.5→0.75→1×, self-cam en PiP **avec demande explicite de permission caméra**, mode miroir, REC (scénario 3). Spec : `04-atelier/07-atelier-guide.html`.
8. **Accessibilité transverse (P1)** — appliquer partout les règles du craft-floor impeccable : contraste AA ≥ 4.5:1, icônes SVG (jamais d'emoji comme icône), cibles ≥ 44 px, focus clavier visible, `prefers-reduced-motion`, état hors-ligne visible (badge « hors ligne · cache » dans le lecteur, spec 05).

## Contraintes

- **Mobile-first 390 px** ; le lecteur vidéo reste plein écran ; pas de modale pour une tâche qui n'en a pas besoin.
- Ne remplace pas le contenu/copy factuel du site sans le signaler ; pas de nouvelles dépendances lourdes.
- Chaque écran implémenté doit couvrir ses états : chargement, vide, erreur, hors-ligne, permission refusée.
- Si tu produis de nouvelles maquettes/design, utilise le skill **impeccable** (`/impeccable`, dépôt pbakaus/impeccable) en mode **Operate**, et suis `design-impeccable.md`.
- Documente chaque écran livré par une courte note (choix UX + critique) dans le README du dossier concerné, comme dans les prototypes.

## Vérification attendue avant de livrer

- Parcours des 7 scénarios de `ux-scenarios.md` rejoués à la main (ou testés) sur mobile 390 px.
- `node --check` (ou lint du projet) sans erreur ; liens internes résolus ; contrastes AA vérifiés ; cibles ≥ 44 px.
- Rapport de ce qui a été livré vs. la liste ci-dessus, avec les écarts éventuels justifiés.
