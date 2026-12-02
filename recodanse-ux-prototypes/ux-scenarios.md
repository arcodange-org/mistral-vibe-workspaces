# Parcours utilisateur (user journey) — ReCoDanse, prototypes mobile

Ce document accompagne les maquettes HTML. Chaque scénario est décrit en **liste ordonnée** puis modélisé en **diagramme de séquence Mermaid**. Les scénarios 4 à 7 correspondent à des cas que la bêta décrite sur recodanse.fr ne couvre probablement pas encore.

Légende des acteurs : **U** = utilisateur (danseur), **ACC** = écran Accueil, **BIB** = Mes passages, **CAL** = Mes cours, **ATL** = Atelier de danse (variants A/B/C/D), **STOCK** = stockage galerie/cloud.

---

## Scénario 1 — « Je révise vite avant le cours » (persona pressé) → Variant B

1. U ouvre l'app → écran Accueil, carte « Reprendre » visible.
2. U tape sur la carte (ou va dans Mes cours) → CAL affiche le cours du jour avec ses 4 vidéos.
3. U tape « ▶ Réviser ce cours » → ATL Variant B s'ouvre **plein écran** sur la vidéo 1, file de séance chargée.
4. U règle 0.5×, boucle 🔁 active par défaut.
5. U tape ‹ › sur les bords (ou swipe) pour passer aux vidéos 2, 3, 4 **sans quitter le plein écran**.
6. U active « Auto ⏭ » : la file s'enchaîne toute seule.
7. Fin de la séance → retour à l'accueil, progression mise à jour.

```mermaid
sequenceDiagram
    actor U as Utilisateur pressé
    participant ACC as Accueil
    participant CAL as Mes cours (03)
    participant ATL as Atelier Variant B (05)
    U->>ACC: Ouvre l'app
    ACC-->>U: Carte « Reprendre » + CTA démo
    U->>CAL: Tape « Cours du jeudi »
    CAL-->>U: 4 vidéos de la séance
    U->>ATL: « ▶ Réviser ce cours »
    ATL-->>U: Plein écran, vidéo 1/4, boucle ON, 1×
    U->>ATL: Règle 0.5×
    loop Enchaînement des vidéos
        U->>ATL: Swipe / bouton › (reste plein écran)
        ATL-->>U: Vidéo suivante, contexte séance conservé
    end
    U->>ATL: Active « Auto ⏭ »
    ATL->>ATL: Enchaîne la file automatiquement
```

---

## Scénario 2 — « Je travaille un passage difficile en séance structurée » → Variant C

1. U cherche « ench » dans Mes passages → trouve « Enchufla + tour à droite ».
2. U ouvre le passage → ATL Variant C.
3. U pose le marqueur **A** au début du pas, **B** à la fin → la zone A-B s'affiche sur la timeline.
4. U active « 🔁 A-B » et règle 0.5×.
5. La vidéo boucle sur l'extrait ; à chaque retour en A, le **compteur de répétitions** incrémente.
6. À 5 répétitions (objectif), écran récapitulatif : « prêt pour 1× au prochain cours ».
7. U tape « Vidéo suivante de la séance » → enchaîne en Variant B.

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant BIB as Mes passages (02)
    participant ATL as Atelier Variant C (06)
    U->>BIB: Recherche « ench »
    BIB-->>U: « Enchufla + tour à droite »
    U->>ATL: Ouvre le passage (plein écran)
    U->>ATL: Pose A puis B sur la timeline
    ATL-->>U: Zone A-B affichée
    U->>ATL: Active boucle A-B + 0.5×
    loop Tant que compteur < 5
        ATL->>ATL: Boucle A-B, compteur++ à chaque passage en A
    end
    ATL-->>U: Récapitulatif de séance (objectif atteint)
    U->>ATL: « Vidéo suivante » → Variant B
```

---

## Scénario 3 — « Je m'entraîne seule chez moi, guidée » (scénario probablement non couvert par la bêta) → Variant D

1. U choisit « Combo 8 temps » dans Mes cours (mar. 11, Hip-hop).
2. U ouvre l'ATL Variant D et tape « ▶ Lancer l'entraînement guidé ».
3. Compte à rebours 3-2-1, puis lecture à **0.5×** (palier 1/3).
4. U active **Self-cam** : l'app demande d'abord la **permission caméra** (état « Autoriser / Plus tard » dans la maquette 07), puis affiche la vignette caméra frontale ; U active aussi **🪞 Miroir** pour danser « en face ».
5. Après 3 boucles, palier automatique **0.75×**, puis **1×** (palier 3/3).
6. U peut appuyer sur **⏺ filmer ma reprise** pour enregistrer sa version et la comparer ensuite.
7. Fin des 3 paliers → résumé de la séance.

```mermaid
sequenceDiagram
    actor U as Utilisateur seule
    participant CAL as Mes cours
    participant ATL as Atelier Variant D (07)
    participant CAM as Caméra frontale (PiP)
    U->>CAL: Choisit « Combo 8 temps »
    U->>ATL: « ▶ Lancer » plein écran
    ATL-->>U: Compte à rebours 3-2-1
    U->>ATL: Active Self-cam
    ATL-->>U: Demande de permission caméra (Autoriser / Plus tard)
    U->>ATL: Autoriser + Miroir
    ATL->>CAM: Flux caméra en vignette
    loop 3 paliers (0.5× → 0.75× → 1×), 3 boucles chacun
        ATL->>ATL: Lecture en boucle, vitesse du palier
        ATL-->>U: Indicateur d'étape 1/3, 2/3, 3/3
    end
    U->>ATL: ⏺ Enregistre sa reprise (optionnel)
    ATL-->>U: Résumé de séance
```

---

## Scénario 4 — « Nouveau visiteur découvre sans compte » (scénario bêta : la démo existe, l'onboarding manque)

1. U atterrit sur l'accueil (variant B onboarding) : 3 écrans « filmer → nommer → réviser ».
2. À chaque étape, CTA « ▶ Essayer la démo maintenant » (sans compte).
3. U lance la démo → ATL sur la vidéo de démonstration, marqueurs et ralenti actifs.
4. U importe ensuite sa propre vidéo depuis la galerie → passage nommé, stocké en local d'abord.

```mermaid
sequenceDiagram
    actor U as Nouveau visiteur
    participant ACC as Accueil onboarding (01B)
    participant ATL as Atelier (démo)
    participant STOCK as Galerie téléphone
    U->>ACC: 3 slides « filmer / nommer / réviser »
    U->>ATL: « Essayer la démo » (sans compte)
    ATL-->>U: Vidéo démo plein écran, ralenti + boucle
    U->>STOCK: Importe une vidéo de cours
    STOCK-->>ATL: Passage créé et nommable
```

---

## Scénario 5 — « Je retrouve un cours des semaines plus tard » → vue timeline (probablement non couvert)

1. U ouvre Mes cours, bascule en vue **timeline 🕘** (variant B).
2. U remonte à « Jeu 6 » : 5 vidéos attachées.
3. U tape sur la carte → ATL Variant B avec la file des 5 vidéos de cette séance passée.

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant CAL as Mes cours timeline (03B)
    participant ATL as Atelier Variant B
    U->>CAL: Bascule vue 🕘 (fil chronologique)
    CAL-->>U: Historique des cours avec nb de vidéos
    U->>CAL: Tape « Jeu 6 · 5 vidéos »
    CAL->>ATL: Ouvre la séance en file de révision
```

---

## Scénario 6 — « Je libère de la place sur mon téléphone » (bêta : cloud annoncé, aide à la suppression « plus tard »)

1. U va dans Compte → stockage : originaux galerie vs copies cloud qualité réduite.
2. Pour chaque vidéo, l'app vérifie que la copie cloud est **disponible et lisible**.
3. U supprime lui-même l'original de la pellicule (l'app ne supprime rien) → espace libéré, révision toujours possible via la copie.

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant CPT as Compte / stockage
    participant CLOUD as Cloud ReCoDanse
    participant GAL as Pellicule téléphone
    U->>CPT: Consulte l'espace
    CPT->>CLOUD: Vérifie copie réduite lisible
    CLOUD-->>CPT: OK pour chaque vidéo
    CPT-->>U: Liste « supprimable en sécurité »
    U->>GAL: Supprime l'original lui-même
    GAL-->>U: Espace libéré
    U->>CPT: Révision toujours OK via la copie cloud
```

---

## Scénario 7 — « Je partage un passage à mon partenaire de danse » (bêta : partie sociale « en construction »)

1. U ouvre un passage dans l'ATL → bouton « Partager ».
2. U choisit un contact ou un groupe → lien du passage (nom + extrait A-B) envoyé.
3. Le partenaire ouvre le lien → lecture du même extrait, même vitesse, pour réviser ensemble à distance.

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant ATL as Atelier (A-B posé)
    participant SOC as Espace social (partage)
    actor P as Partenaire
    U->>ATL: « Partager ce passage »
    ATL->>SOC: Lien extrait A-B + nom du passage
    SOC->>P: Notification + lien
    P->>ATL: Ouvre le même extrait, même ralenti
```

---

## Tableau récapitulatif maquette ↔ scénario

| Écran / variant | Fichier | Scénario principal |
|---|---|---|
| Accueil A | 01-accueil.html | Reprise rapide (1) |
| Accueil B (onboarding) | 01b-accueil-onboarding.html | Découverte sans compte (4) |
| Mes passages A (liste) | 02-mes-passages.html | Recherche par nom (2) |
| Mes passages B (grille + tags) | 02b-mes-passages-grille.html | Navigation visuelle (2) |
| Mes cours A (calendrier) | 03-mes-cours-calendrier.html | Cours du jour (1) |
| Mes cours B (timeline) | 03b-mes-cours-timeline.html | Retrouver un ancien cours (5) |
| Atelier A (classique) | 04-atelier-classique.html | Baseline lecteur |
| Atelier B (rapide / file) | 05-atelier-rapide.html | Révision pressée plein écran (1) |
| Atelier C (séance A-B) | 06-atelier-seance.html | Passage difficile structuré (2) |
| Atelier D (guidé + self-cam) | 07-atelier-guide.html | Entraînement seule guidé (3) |
| Compte / stockage | 08-compte-stockage.html | Libérer de la place en sécurité (6) |
| Partage d'un passage | 09-partage.html | Partage extrait A-B au partenaire (7) |
