# Design notes — application du skill « impeccable » (v4.13.0) aux prototypes ReCoDanse

Document de tokens équivalent au DESIGN.md du skill, rédigé à partir du monde visuel existant (hérité, pas remplacé) et des références du skill : `new-work.md`, `craft-floor.md`, `critique-rubric.md`, `typeset.md`. Le lanceur binaire du skill n'étant pas disponible dans cet environnement, le contexte projet existant (`audit.md`, `ux-scenarios.md`) tient lieu de PRODUCT.md.

## Mode et scène

- **Mode : Operate.** L'atelier est un outil de révision : scanabilité, cohérence, attentes natives priment sur l'expression. L'ambition s'exprime par la précision et la retenue.
- **Scène physique justifiant le sombre** (craft-floor : le thème ne se choisit pas par catégorie) : la danseuse révise souvent le soir, en salle peu éclairée ou dans les transports de nuit — un fond near-black évite l'éblouissement et laisse la vidéo porter la lumière.

## Contrat de direction (résumé des 6 blocs de new-work.md)

- **THESIS** : l'atelier plein écran est un banc de révision, pas un lecteur vidéo : la vidéo occupe le cadre, le chrome se fait oublier, et chaque contrôle visible répond à une action de révision réelle (lire, ralentir, boucler, marquer).
- **OWN-WORLD** : fond `#0b0b10`, surfaces `#15151d`, lignes `#26262f`, accent corail `#ff5c7a` réservé aux actions primaires, violet `#8b5cf6` pour les états actifs secondaires, vert `#34d399` pour les confirmations. Encre sur accent : `#2a0d15` (contraste AA ≥ 4.5:1, voir critique). Icônes = un seul jeu SVG inline (grille 24, trait 1.8, caps arrondis).
- **STORY** : l'utilisateur ouvre un passage, le ralentit, boucle l'extrait qui résiste, et voit sa progression — sans jamais quitter le plein écran.
- **FIRST VIEWPORT** : vidéo plein cadre ; en haut, titre + retour ; en bas, barre de transport unique (lecture, vitesses segmentées, boucle, A-B) ; le reste en divulgation progressive.
- **FORM** : 4 structures matériellement différentes (Focus, Studio, Plein cadre, Labo), cf. dossier `07-impeccable-atelier/`.
- **FINISH** : vérification mécanique (syntaxe JS, liens, cibles 44 px, contraste) + critique rubric dans `critique-impeccable.md`.

## Tokens

| Token | Valeur | Usage |
|---|---|---|
| `--bg` | `#0b0b10` | fond plein écran |
| `--surface` | `#15151d` | cartes, panneaux |
| `--line` | `#26262f` | séparateurs |
| `--txt` | `#f4f2f4` | texte principal (contraste ~15:1 sur `--bg`) |
| `--muted` | `#c9a7b1` | texte secondaire **teinté de la teinte d'accent**, jamais gris neutre (règle craft-floor) |
| `--accent` | `#ff5c7a` | action primaire uniquement |
| `--accent-ink` | `#2a0d15` | texte posé sur `--accent` (AA) |
| `--accent2` | `#8b5cf6` | états actifs (boucle, miroir…) |
| `--ok` | `#34d399` | confirmations |
| `--font` | pile système `-apple-system,'Segoe UI',Roboto,sans-serif` | mode Operate : pile système recommandée par typeset.md |
| échelle type | display 28/700/-0.02em · titre 17/600 · corps 14/1.5 · méta 12/500 · label 11/600 +0.08em en capitales | rôles distincts à la lecture |
| espacement | base 4 px ; marge au-dessus d'un titre 24 px, en-dessous 8 px (règle craft-floor) | rythme unique |
| rayons | 10 px contrôles · 16 px cartes · pilules complètes | — |
| cibles tactiles | ≥ 44 × 44 px partout | personas Casey/Sam |
| motion | `240ms cubic-bezier(0.16,1,0.3,1)` (ease-out exponentiel) sur le chrome ; un seul moment scénarisé (révélation des contrôles) ; `prefers-reduced-motion` respecté | craft-floor « Motion » |
| focus | `:focus-visible` contour 2 px `--accent2` + offset 2 px | persona Sam |
