# 8 mouvements de la vidéo 9gag — mannequin 3D

Reproduction, avec un mannequin/squelette 3D, des **8 mouvements des 8 premières secondes** de la
vidéo [9gag `avW07bO`](https://img-9gag-fun.9cache.com/photo/avW07bO_460svav1.mp4)
(16 s, 30 ips) : **une pose par seconde**, rejouée en boucle de 8 s.

Inspiré du dépôt
[`arcodange-org/dance-hips-movement-3D-comparison`](https://github.com/arcodange-org/dance-hips-movement-3D-comparison)
(mêmes conventions de rig : bassin à ~0,88 m, segments qui pendent selon `-y`, repères des
épaules/hanches empruntés à `src/rigJoints.ts` et `src/anatomy.ts`).

## Contenu

- `index.html` — page autonome (aucune dépendance externe : three.js est embarqué).
- `main.js` — squelette hiérarchique (bassin, poitrine, tête, bras, jambes, pieds) animé en
  trois.js ; interpolation lissée entre les 8 poses, une par seconde ; caméra draggable.
- `poses.js` — les 8 poses, décrites image par image (angles en degrés).
- `frames/f01..f08.png` — les 8 images de référence extraites de la vidéo (1 image / seconde,
  `ffmpeg -vf fps=1`), montrées en pellicule en bas de page.
- `vendor/three.module.js` — three.js embarqué (v0.187), pour un fonctionnement hors ligne.

## Les 8 poses (1 par seconde)

| t | Pose |
|---|------|
| 0 s | Appui jambe gauche fléchie, droite croisée devant sur la pointe, bassin à gauche, tête baissée |
| 1 s | Équilibre gauche, droite levée et pliée devant, bassin déhanché à gauche |
| 2 s | Grand plié écarté, pieds en dehors, bassin bas, tête relevée |
| 3 s | Équilibre gauche, droite pliée pied levé derrière, bassin à droite, tête en arrière |
| 4 s | Pied gauche devant / droit derrière, bassin basculé à droite, tête droite |
| 5 s | Équilibre gauche, droite levée devant, bras droit vers le genou, tête baissée |
| 6 s | Marche : gauche devant pliée, droite derrière talon levé, coude droit plié |
| 7 s | Mouvement latéral, bassin déhanché, bras écartés |

## Lancer

ouvrir `index.html` via un serveur local (les modules ES exigent http) :

```bash
cd recodanse-video-9gag-8-mouvements
python3 -m http.server 8000
# puis http://localhost:8000/
```

Glissez sur la scène pour tourner la caméra, bouton ⏸/▶ pour geler la lecture.
