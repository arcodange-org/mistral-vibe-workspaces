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
  - [ ] **T8.4 Maquettes manquantes** : scénarios 6 (compte/stockage/libération d'espace) et 7 (partage social d'un passage A-B) documentés mais sans écran → maquettes `08-compte-stockage.html` et `09-partage.html` à produire.
  - [ ] **T8.5 Permissions caméra** : le self-cam du variant D (07) suppose la permission accordée → ajouter un écran/état de demande de permission caméra.
- [x] T9. Corrections T8.1–T8.3 appliquées (itération n°1) ; re-vérification syntaxe JS effectuée.
- [ ] T10. Nouvelle passe de critique (T8bis) après production de T8.4/T8.5 → générera T10.x…
- [ ] T11. Itération n°2 (voire plus) jusqu'à satisfaction

## Phase 4 — Vérification finale
- [ ] T12. Vérifier tous les fichiers (liens, JS sans erreur, format 390 px), mettre à jour `index.html`
- [ ] T13. Relire `audit.md` + `ux-scenarios.md` : cohérence avec les maquettes finales

## Historique des itérations de critique
| Itération | Défauts trouvés (T8.x) | Corrections appliquées | Statut |
|---|---|---|---|
| 1 | T8.1 cibles < 44 px · T8.2 conflit ‹ ›/tap · T8.3 pas d'état hors-ligne · T8.4/T8.5 maquettes manquantes | T8.1–T8.3 corrigés dans 05/06/07 (pills 44 px, aria-labels, badge hors-ligne) | T8.4 et T8.5 restent ouverts → reboucle T10 |
