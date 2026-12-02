# Audit UX — ReCoDanse (recodanse.fr)

## 1. Produit et fonctionnalités clés identifiées

ReCoDanse est une app web mobile-first destinée aux danseuses/danseurs qui **filment leurs cours** pour les réviser. D'après la page d'accueil et la démo :

| Fonctionnalité | Description (site) | Écran clé |
|---|---|---|
| Démo sans compte | « La démo est prête, sans compte » | Accueil / onboarding |
| Mes passages | Nommer ses passages (« enchufla », « tour à droite ») et les retrouver en tapant 3 lettres | Bibliothèque + recherche |
| Mes cours | Depuis la galerie, retrouver ses séances au fil des semaines + vidéos associées | Calendrier |
| Atelier de danse | Ouvrir un passage, **ralentir** et **répéter en boucle** | Lecteur plein écran |
| Compte (optionnel) | Copie cloud qualité réduite, synchro multi-appareil, libération d'espace pellicule | Compte / cloud |
| Carte sociale (en construction) | Danser à plusieurs, découvrir des lieux | Social |

## 2. Critique constructive de l'existant (d'après le parcours décrit)

1. **Le changement de vidéo casse la séance.** Le site dit « le passage s'ouvre dans l'atelier de danse » : pour passer à un autre passage, l'utilisateur doit visiblement sortir du lecteur. Pour une personne pressée qui enchaîne 3–4 vidéos de révision, chaque changement = 3–4 taps et une perte de plein écran. **Proposition : une file de séance (queue) accessible sans quitter le plein écran.**
2. **La recherche « 3 lettres » est bien, mais isolée.** Elle semble rattachée à « Mes passages » ; il manque un accès direct depuis l'atelier (« je suis en plein écran, je veux le passage suivant de ce cours »).
3. **Le calendrier existe mais le lien cours → vidéos → atelier n'est pas évident** dans le parcours décrit (galerie → mes cours → calendrier). **Proposition : un calendrier où chaque jour montre directement les vidéos de la séance, tap = atelier.**
4. **Ralenti + boucle sont les deux seules fonctions de révision annoncées.** Rien sur les marqueurs de temps, la boucle A-B, ou un compteur de répétitions qui structure l'entraînement. **Proposition : variant « séance d'entraînement » avec boucle A-B et objectif de répétitions.**
5. **La démo « sans compte » est un bon levier**, mais l'accueil gagnerait à montrer immédiatement une valeur concrète (dernier passage repris, progression) plutôt qu'un pitch.

## 3. Personae cibles des prototypes

- **Persona pressé/fainéant** : veut réviser vite, enchaîner plusieurs vidéos dans la même séance, rester en plein écran. → Variant B (atelier rapide).
- **Persona en séance structurée** : travaille un passage précis avec boucle et objectifs. → Variant C (atelier séance).
- **Persona découverte** : essaie sans compte. → Accueil + bibliothèque + calendrier.

## 4. Écrans prototypés (format mobile 390 px)

- `01-accueil.html` — accueil / reprise rapide / CTA démo
- `02-mes-passages.html` — bibliothèque + recherche instantanée + filtres
- `03-mes-cours-calendrier.html` — calendrier des cours avec vidéos de séance
- `04-atelier-classique.html` — Variant A : lecteur plein écran « standard »
- `05-atelier-rapide.html` — Variant B : file de séance, changement de vidéo **sans quitter le plein écran**
- `07-atelier-guide.html` — Variant D : compte à rebours, paliers 0.5→0.75→1×, self-cam (permission caméra demandée), miroir, REC
- `08-compte-stockage.html` — Compte / stockage : copie cloud vérifiée, liste « supprimable en sécurité », l'app ne supprime rien
- `09-partage.html` — Partage d'un passage : lien avec extrait A-B + vitesse, envoyé à un contact ou groupe
