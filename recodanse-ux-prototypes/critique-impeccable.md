# Critique impeccable — prototypes ReCoDanse (écrans 01–09 + variants 10–13)

⚠️ **DEGRADED : single-context (pas d'outil sub-agent ni de détecteur navigateur dans cet environnement).** Méthode : évaluation de design (Assessment A) réalisée inline selon `critique-rubric.md` du skill impeccable v4.13.0 ; Assessment B (détecteur + navigateur) non réalisable — les vérifications mécaniques disponibles (syntaxe JS, liens, cibles tactiles, contraste calculé) ont été faites à la place. Cible : `recodanse-ux-prototypes/` (13 maquettes HTML 390 px). Mode : **Operate**.

## Scores — 10 heuristiques de Nielsen (0–4)

| # | Heuristique | Écrans 01–09 | Variants 10–13 | Point suivant |
|---|---|---|---|---|
| 1 | Visibilité du statut système | 3 | 4 | 01–09 : peu de feedback hors lecteur (badge hors-ligne bienvenu) |
| 2 | Correspondance monde réel | 3 | 3 | vocabulaire danse OK ; « A-B » à expliquer pour un débutant |
| 3 | Contrôle et liberté | 3 | 3 | sorties présentes (retour, fermer) ; pas d'annulation sur actions sociales |
| 4 | Cohérence et standards | 2 | 4 | **F1** : deux systèmes d'icônes (emoji vs SVG) coexistent |
| 5 | Prévention des erreurs | 3 | 3 | 08 protège bien (copie non lisible non cochable) |
| 6 | Reconnaissance plutôt que mémoire | 3 | 4 | F : marqueurs/timeline visibles = le bon point |
| 7 | Flexibilité et efficacité | 2 | 3 | peu de raccourcis/gestes avancés documentés |
| 8 | Design minimaliste | 3 | 4 | barres de contrôle denses mais justifiées en mode Operate |
| 9 | Reconnaissance/diagnostic des erreurs | 2 | 3 | peu d'états d'erreur (hors-ligne, permission caméra OK sur 07) |
| 10 | Aide et documentation | 3 | 3 | panneaux « Note UX » originaux ; pas d'aide contextuelle in-app |
| **Total** | | **27/40 → ~32/40 après rétrofit** | **35/40** | F1/F2/F3/F6 corrigés sur 01–09 (rétrofit SVG/AA, itération 4) |

## Charge cognitive (checklist critique-rubric)

- Écrans 01–09 : **2–3 échecs** (charge modérée) — navigation à 5 entrées sur 08, décision « supprimer » à 2 niveaux sur 08.
- Variant E (10) : **0–1 échec** (barre unique, ≤4 choix) — charge faible.
- Variant H (13) : **4+ échecs** (≈10 éléments simultanés) — charge élevée, assumée pour le persona expert.

## Findings (sévérité P0–P3)

- **[F1 · P1 · heuristique 4] ✅ CORRIGÉ (rétrofit)** Icônes : les écrans 01–09 utilisaient des emoji (💡 ▶ ☁️ 🔁 📶) comme système d'icônes. **Fix appliqué** : jeu SVG inline unique (trait 1.8) sur nav, transport, badges, vignettes, onboarding — dans 01–09 comme dans 10–13. Des emoji textuels subsistent dans la prose (ex. 🔍 dans un placeholder, 🎉 dans un récap) : ce sont des étiquettes de texte, pas des icônes.
- **[F2 · P1 · accessibilité] ✅ CORRIGÉ (rétrofit)** Contraste : texte blanc sur accent `#ff5c7a` ≈ **2,97:1** (échec AA 4.5:1) sur les boutons primaires de 01–07. **Fix appliqué** : encre `--accent-ink:#2a0d15` (6,05:1) sur toutes les surfaces `--accent`, et `--accent2` assombri `#8b5cf6 → #7c3aed` (blanc dessus : 5,7:1).
- **[F3 · P2 · heuristique 8] ✅ CORRIGÉ (rétrofit)** Texte secondaire gris neutre (`#9a9aa6` / `#b9b9c4`) sur fond sombre dans 01–09. **Fix appliqué** : `--muted:#c9a7b1` teinté corail partout (9,02:1 sur fond).
- **[F4 · P2 · heuristique 1]** 09 (partage) : après envoi, le CTA disparaît sans état alternatif — l'utilisateur expert ne peut pas renvoyer. **Fix** : garder un « Renvoyer ».
- **[F5 · P3 · persona Casey]** Cibles tactiles : globalement ≥ 44 px (T8.1), mais le scrubber de 11 a un rail de 4 px (hit area 26 px compensée) — à valider au pouce.
- **[F6 · P3 · persona Sam] ✅ CORRIGÉ (rétrofit)** `prefers-reduced-motion` et focus `:focus-visible` (contour 2 px `--accent2`) désormais globaux dans 01–13.

## Forces retenues

1. Cibles tactiles ≥ 44 px systématisées (T8.1) et états « permission caméra » / « hors-ligne » (07, 05) — bonne visibilité du statut.
2. Écran 08 : la règle « l'app ne supprime rien » + copie cloud vérifiée lisible est une excellente prévention d'erreur (heuristique 5).
3. Panneaux « Note UX » dans chaque maquette : documentation contextuelle originale (heuristique 10).

## Red flags par persona

- **Alex (expert)** : pas de raccourcis clavier/gestes documentés ; 09 figé après envoi (F4).
- **Jordan (débutant)** : « A-B », « paliers » sans explication inline ; variant H (13) trop chargé pour lui.
- **Sam (accessibilité)** : F2 (contraste), F6 (focus, reduced-motion) sur 01–09 ; corrigés dans 10–13.
- **Casey (mobile)** : F5 à vérifier ; actions primaires bien en zone pouce (bas d'écran).

## Questions ouvertes (à trancher avec l'équipe produit)

1. Le variant G (plein cadre) sacrifie la timeline : acceptable pour la révision « rapide », ou faut-il un accès A-B même minimal ?
2. Faut-il unifier 01–09 sur le système d'icônes SVG + contraste AA des variants 10–13 (changement de DESIGN) ?
3. Le variant H (labo) vaut-il d'être livré tel quel à tous, ou derrière un réglage « mode expert » ?

## Mise à jour — itération 4 (rétrofit 01–09)

Décision prise avec l'utilisateur : **unifier 01–09 sur le système SVG/AA** des variants 10–13 (les findings P1 d'accessibilité sont non négociables), et garder le variant G tel quel en attendant des tests utilisateurs. Rétrofit appliqué mécaniquement sur les 12 maquettes 01–09 : jeu d'icônes SVG unique, `--accent-ink` sur `--accent`, `--accent2` assombri, `--muted` teinté, `:focus-visible` + `prefers-reduced-motion` globaux. Vérifications : `node --check` OK, liens OK, aucun `color:#fff` sur `var(--accent)` restant. Le compromis plein cadre de G reste une question de test utilisateur, pas de design.
