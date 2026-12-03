# Plan de tâches — Prototypes UX ReCoDanse (boucle d'amélioration continue)

Règles du plan :
1. Chaque phase produit des **variants** (minimum 2 par écran clé, 4 pour l'atelier d'entraînement).
2. La tâche **T8 est une étape de critique/audit obligatoire** : elle produit elle-même de nouvelles tâches (T8.x) qui sont ajoutées à cette liste.
3. Tant que la critique trouve des défauts non résolus, on reboucle (T8 → T9 → T8bis…). Le plan ne se termine que quand la critique ne génère plus de tâche bloquante.

## Phase 1 — Fondation
- [x] T1. Auditer recodanse.fr (fonctionnalités clés : démo, passages nommés, cours/calendrier, atelier ralenti+boucle, cloud, social) → `audit.md`
- [x] T2. Identifier les écrans clés et les personae (pressé, séance structurée, découverte)

## Phase 2 — Maquettes par écran (avec variants)
- [x] T3. Accueil : variant A (reprise rapide) `01-accueil.html` + variant B (onboarding 3 slides) `01b-accueil-onboarding.html`
- [x] T4. Mes passages : variant A (liste + recherche) `02-mes-passages.html` + variant B (grille + nuage de tags) `02b-mes-passages-grille.html`
- [x] T5. Mes cours : variant A (calendrier semaine) `03-mes-cours-calendrier.html` + variant B (timeline) `03b-mes-cours-timeline.html`
- [x] T6. Atelier d'entraînement — **4 variants** :
  - [x] T6a. Variant A classique (contrôles au tap, boucle globale) `04-atelier-classique.html`
  - [x] T6b. Variant B rapide : file de séance, changement de vidéo **sans quitter le plein écran** `05-atelier-rapide.html`
  - [x] T6c. Variant C séance structurée : boucle A-B + compteur de répétitions `06-atelier-seance.html`
  - [x] T6d. Variant D guidé : compte à rebours, paliers 0.5→1×, self-cam PiP, miroir, REC `07-atelier-guide.html`
- [x] T7. Documenter les parcours : scénarios ordonnés + diagrammes Mermaid → `ux-scenarios.md` (incluant les scénarios non couverts par la bêta : self-cam, partage, libération d'espace, reprise multi-appareil)

## Phase 3 — Critique / audit auto-générateur (boucle)
- [x] **T8. Critique/audit de toutes les propositions** (ergonomie mobile, cohérence entre variants, couverture des scénarios, accessibilité, perfs). A généré les tâches suivantes :
  - [x] **T8.1 Accessibilité** : pills de vitesse à 30–32 px (< seuil 44 px) et tags à 10.5 px → cibles passées à min-height 44 px dans 05/06/07.
  - [x] **T8.2 Conflit de gestes variant B** : boutons ‹ › permanents proches de la zone de tap play/pause → boutons réduits/arrondis + `aria-label` ajoutés.
  - [x] **T8.3 État hors-ligne** : aucune maquette ne couvrait la révision sans réseau (métro) → badge « 📶 hors ligne · cache » ajouté au HUD du variant B (05), réactif aux événements online/offline.
  - [x] **T8.4 Maquettes manquantes** : scénarios 6 (compte/stockage/libération d'espace) et 7 (partage social d'un passage A-B) documentés mais sans écran → maquettes `08-compte-stockage.html` et `09-partage.html` à produire.
  - [x] **T8.5 Permissions caméra** : le self-cam du variant D (07) suppose la permission accordée → ajouter un écran/état de demande de permission caméra.
- [x] T9. Corrections T8.1–T8.3 appliquées (itération n°1) ; re-vérification syntaxe JS effectuée.
- [x] T10. Nouvelle passe de critique (T8bis) après production de T8.4/T8.5 :
  - [x] **T10.1** : dans `09-partage.html`, le bouton ✕ appelait `history.back()` (sans effet en ouverture directe du fichier) → remplacé par un lien vers l'atelier (06).
  - [x] **T10.2** : état permission caméra de T8.5 vérifié dans `07` (modale « Autoriser / Plus tard », self-cam activée seulement après autorisation, toast si « Plus tard ») → conforme.
  - [x] Aucun autre défaut bloquant sur 08/09 (syntaxe JS vérifiée, liens internes OK, cibles tactiles ≥ 44 px).
- [x] T11. Itération n°2 réalisée : aucun défaut bloquant restant → la boucle de critique se termine ici.

## Phase 4 — Vérification finale
- [x] T12. Vérification de tous les fichiers (`node --check` sur chaque script inline, liens internes résolus, format 390 px), `index.html` mis à jour avec les écrans 5 et 6
- [x] T13. Relire `audit.md` + `ux-scenarios.md` : scénarios 3/6/7 et table récapitulative alignés sur les maquettes finales

## Phase 5 — Application du skill « impeccable » (pbakaus/impeccable v4.13.0)
- [x] T14. Lire le skill (SKILL.md + new-work.md + craft-floor.md + critique-rubric.md + typeset.md) ; mode retenu : **Operate** ; lanceur binaire indisponible → contexte projet existant utilisé (run dégradé déclaré).
- [x] T15. Tokens + contrat de direction → `design-impeccable.md` (thème sombre justifié par la scène d'usage, échelle type, icônes SVG, cibles 44 px, contraste AA).
- [x] T16. **4 variants** de l'atelier produits dans `07-impeccable-atelier/` : E Focus (10) · F Studio (11) · G Plein cadre (12) · H Labo (13), chacun avec justification + critique constructive en panneau « Note UX ».
- [x] T17. Critique rubric complète (Nielsen 0–4, charge cognitive, personae Alex/Jordan/Sam/Casey, findings P0–P3) → `critique-impeccable.md` (bannière DEGRADED mono-contexte).
- [x] T18. `index.html` + README racine + docs mis à jour ; vérification JS/liens de tous les fichiers.
- [x] T19. **Rétrofit 01–09** sur le système SVG/AA (décision utilisateur : unifier plutôt que tester G d'abord) : icônes SVG uniques, `--accent-ink` sur accent, `--accent2` assombri (#7c3aed), `--muted` teinté, focus-visible + reduced-motion globaux → F1/F2/F3/F6 corrigés.

## Historique des itérations de critique
| Itération | Défauts trouvés (T8.x) | Corrections appliquées | Statut |
|---|---|---|---|
| 1 | T8.1 cibles < 44 px · T8.2 conflit ‹ ›/tap · T8.3 pas d'état hors-ligne · T8.4/T8.5 maquettes manquantes | T8.1–T8.3 corrigés dans 05/06/07 (pills 44 px, aria-labels, badge hors-ligne) | T8.4 et T8.5 restent ouverts → reboucle T10 |
| 2 | T8.4 → 08/09 produits · T8.5 → modale permission caméra dans 07 · T10.1 bouton ✕ sans effet en ouverture directe (09) · T10.2 état permission à vérifier (07) | T8.4 : `05-compte/08-compte-stockage.html` + `06-partage/09-partage.html` · T8.5 : modale « Autoriser / Plus tard » dans 07 · T10.1 corrigé (lien vers atelier 06) · T10.2 conforme | Aucun défaut bloquant → fin de boucle (T11) |
| 3 | Application skill impeccable : F1 icônes emoji incohérentes (P1) · F2 contraste blanc/#ff5c7a = 2,97:1 (P1) · F3 secondaire gris non teinté (P2) · F4 09 figé après envoi (P2) · F5 scrubber 4 px (P3) · F6 focus/reduced-motion manquants (P3) | 4 variants 10–13 avec SVG unique, encre AA sur accent, muted teinté, focus-visible, reduced-motion → `critique-impeccable.md` + `design-impeccable.md` | 01–09 non rétrofittés (décision produit ouverte, question 2 du rapport) |
| 4 | Décision utilisateur : unifier 01–09 (P1 AA non négociables) plutôt que valider G d'abord | Rétrofit mécanique des 12 maquettes 01–09 (T19) : SVG unique, accent-ink, accent2 #7c3aed, muted teinté, focus/reduced-motion | F1/F2/F3/F6 clos ; F4/F5 ouverts (itération suivante si besoin) ; G à valider en test utilisateur |
