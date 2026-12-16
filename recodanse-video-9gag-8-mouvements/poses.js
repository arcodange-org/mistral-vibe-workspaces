// Les 8 poses des 8 premières secondes de la vidéo
// https://img-9gag-fun.9cache.com/photo/avW07bO_460svav1.mp4
// Une pose par seconde (t = 0..7). Angles en degrés.
//
// Conventions (repère caméra : +z vers la caméra, +x vers la droite de l'image) :
// - hipFlex > 0 : cuisse vers l'avant ; hipAbd > 0 : jambe écartée vers l'extérieur
// - knee > 0 : genou plié (mollet vers l'arrière) ; ankle > 0 : pointe (talon levé)
// - shFlex > 0 : bras vers l'avant ; shAbd > 0 : bras écarté ; elbow > 0 : coude plié
// - chest/head rotation.x > 0 : penché en avant ; pelvis rotation.z > 0 : bascule vers la droite de l'image

export const POSES = [
  {
    // t = 0 s — appui jambe gauche fléchie, jambe droite croisée devant sur la pointe,
    // bassin décalé à gauche, bras le long du corps, tête baissée vers le pied droit.
    label: "Appui gauche, droite croisée devant sur la pointe, tête baissée",
    pelvisPos: [-0.06, 0.84, 0.0], pelvisRot: [0, 0, 6],
    chestRot: [4, 0, 0], headRot: [26, 0, -8],
    legL: { hipFlex: 14, hipAbd: 4, knee: 24, ankle: 4 },
    legR: { hipFlex: 34, hipAbd: -8, knee: 68, ankle: 42 },
    armL: { shFlex: 6, shAbd: 10, elbow: 12 },
    armR: { shFlex: 8, shAbd: 12, elbow: 14 },
  },
  {
    // t = 1 s — équilibre sur la gauche, droite levée et fléchie devant (pied en l'air),
    // bassin déhanché à gauche, tête baissée vers la jambe levée.
    label: "Équilibre gauche, droite levée pliée devant, bassin à gauche",
    pelvisPos: [-0.11, 0.88, 0.0], pelvisRot: [0, 0, 10],
    chestRot: [6, 0, -4], headRot: [22, 0, 0],
    legL: { hipFlex: 10, hipAbd: 2, knee: 18, ankle: 2 },
    legR: { hipFlex: 72, hipAbd: 16, knee: 92, ankle: 10 },
    armL: { shFlex: 4, shAbd: 12, elbow: 10 },
    armR: { shFlex: 6, shAbd: 14, elbow: 12 },
  },
  {
    // t = 2 s — grand plié jambes écartées, pieds tournés vers l'extérieur,
    // bassin bas, buste droit, tête relevée (sourire).
    label: "Grand plié écarté, pieds en dehors, bassin bas, tête relevée",
    pelvisPos: [0.0, 0.60, 0.0], pelvisRot: [8, 0, 0],
    chestRot: [2, 0, 0], headRot: [-10, 0, 0],
    legL: { hipFlex: 52, hipAbd: 34, knee: 82, ankle: 6 },
    legR: { hipFlex: 52, hipAbd: 34, knee: 82, ankle: 6 },
    armL: { shFlex: 2, shAbd: 10, elbow: 16 },
    armR: { shFlex: 2, shAbd: 10, elbow: 16 },
  },
  {
    // t = 3 s — équilibre sur la gauche, droite pliée avec le pied levé derrière,
    // bassin poussé à droite, tête penchée en arrière (sourire vers le haut).
    label: "Équilibre gauche, droite derrière pliée, bassin à droite, tête en arrière",
    pelvisPos: [0.09, 0.85, 0.0], pelvisRot: [0, 0, -9],
    chestRot: [-4, 0, 3], headRot: [-32, 0, 0],
    legL: { hipFlex: 12, hipAbd: 3, knee: 20, ankle: 2 },
    legR: { hipFlex: -28, hipAbd: 6, knee: 72, ankle: 30 },
    armL: { shFlex: 4, shAbd: 12, elbow: 10 },
    armR: { shFlex: 2, shAbd: 14, elbow: 8 },
  },
  {
    // t = 4 s — pied gauche devant, pied droit en retrait, genoux souples,
    // bassin basculé à droite, tête droite vers la caméra.
    label: "Grand écart avant/arrière, bassin basculé à droite, tête droite",
    pelvisPos: [0.05, 0.80, 0.02], pelvisRot: [0, 0, -7],
    chestRot: [3, 0, 0], headRot: [0, 0, 0],
    legL: { hipFlex: 32, hipAbd: 5, knee: 26, ankle: 4 },
    legR: { hipFlex: -22, hipAbd: 5, knee: 16, ankle: 14 },
    armL: { shFlex: 5, shAbd: 12, elbow: 12 },
    armR: { shFlex: 5, shAbd: 14, elbow: 12 },
  },
  {
    // t = 5 s — équilibre sur la gauche, droite levée genou plié devant,
    // hanches décalées à droite, bras droit abaissé vers le genou, tête baissée.
    label: "Équilibre gauche, droite levée devant, bras droit vers le genou",
    pelvisPos: [0.08, 0.87, 0.0], pelvisRot: [0, 0, -8],
    chestRot: [8, 0, 4], headRot: [24, 0, 6],
    legL: { hipFlex: 10, hipAbd: 2, knee: 18, ankle: 2 },
    legR: { hipFlex: 76, hipAbd: 12, knee: 95, ankle: 8 },
    armL: { shFlex: 4, shAbd: 12, elbow: 10 },
    armR: { shFlex: 58, shAbd: 18, elbow: 42 },
  },
  {
    // t = 6 s — marche décalée : gauche devant pliée, droite derrière talon relevé,
    // bras droit plié au coude, tête tournée vers la caméra.
    label: "Marche : gauche devant, droite derrière talon levé, coude droit plié",
    pelvisPos: [0.0, 0.83, 0.03], pelvisRot: [2, 4, 0],
    chestRot: [4, -3, 0], headRot: [-4, 0, 0],
    legL: { hipFlex: 36, hipAbd: 4, knee: 32, ankle: 2 },
    legR: { hipFlex: -26, hipAbd: 4, knee: 12, ankle: 32 },
    armL: { shFlex: 4, shAbd: 12, elbow: 10 },
    armR: { shFlex: 20, shAbd: 8, elbow: 88 },
  },
  {
    // t = 7 s — mouvement latéral : appui sur la jambe avant pliée, arrière fléchie,
    // bassin déhanché sur le côté, deux bras écartés, tête droite.
    label: "Mouvement latéral, bassin déhanché, bras écartés",
    pelvisPos: [0.07, 0.82, 0.0], pelvisRot: [0, 6, -8],
    chestRot: [6, 0, 2], headRot: [0, 0, 0],
    legL: { hipFlex: 40, hipAbd: 6, knee: 36, ankle: 4 },
    legR: { hipFlex: -16, hipAbd: 6, knee: 26, ankle: 18 },
    armL: { shFlex: 10, shAbd: 42, elbow: 18 },
    armR: { shFlex: 10, shAbd: 42, elbow: 18 },
  },
];

export const DUREE_TOTALE = POSES.length; // 8 s, une pose par seconde
