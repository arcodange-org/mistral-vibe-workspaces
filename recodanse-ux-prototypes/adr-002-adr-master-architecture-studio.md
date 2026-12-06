# ADR-002 — ADR-MASTER de la session d'architecture UX : « UX-First Studio Architecture, Progressive Formalization & Decoupled Beat/Video Engine »

- **Statut** : proposé (issu de la session du 6 décembre 2026, voir « Source »)
- **Date** : 2025-12-06
- **Dossier concerné** : `recodanse-ux-prototypes/`
- **Source** : transcription complète de la session UX & Product Architecture (PDF, 14 pages) : ADR-MASTER, schémas d'état Mermaid, spécifications d'UI. Les ADR-001…ADR-005 cités ci-dessous sont ceux **de la session**, distincts de la numérotation ADR de ce dossier.

## Contexte et problème

ReCoDanse est un espace de travail chorégraphique où des danseurs travaillent sur plusieurs semaines, avec plusieurs séances d'entraînement autour d'un même morceau. Le produit actuel souffre de **règles rigides et « bêtes »** qui enferment l'UX (roue de 7 chambres en bas, fragmentation des modes, UUID et offsets techniques affichés). Le but : aider les danseurs à extraire le tempo variable d'une chorégraphie, attraper les breaks et les hits musicaux, voir les bonnes vidéos sur les bonnes phases du morceau, s'enregistrer sur la musique à vitesse variable avec replay comparatif — **sans imposer de règles pédagogiques** (« c'est un outil, pas un cours »).

## Décision

Adopter l'**ADR-MASTER de la session** comme gouvernance contraignante (« binding governance for all coding agents »), articulé autour de 5 principes :

### 1. Frameworks UX directeurs

1. **Progressive Formalization** (Shipman & Marshall) : la donnée entre « lâche » et ne gagne en précision que quand l'utilisateur en tire de la valeur.
2. **OOUX** (Sophia Prater) : objets du monde réel découplés (ChoreographySpace, AudioTrack, Phase, TempoAnchor, VideoAsset, VideoLink).
3. **Direct Manipulation** (Shneiderman) : tap-to-beat, micro-ajustements live, scrubbing direct — pas de formulaires numériques indirects.
4. **Loi de Postel** : ingestion libérale de médias hétérogènes ; UI propre, **zéro fuite technique** (jamais d'UUID ni d'offsets négatifs affichés).
5. **Théorie de la charge cognitive & loi de Hick** : pas de « button creep » ni de fragmentation des modes ; les contrôles existants s'adaptent au contexte.

### 2. Schéma de domaine découplé (OOUX)

```ts
interface ChoreographySpace {
  id: string; title: string; members: Member[];
  audioTrack: AudioTrack | null;   // Nullable : l'espace fonctionne sans musique dès le jour 1
  tempoAnchors: TempoAnchor[];     // carte de pulsation musicale indépendante
  phases: Phase[];                 // sections sémantiques élastiques, non exclusives
  videoAssets: VideoAsset[];       // fichiers vidéo indépendants
  videoLinks: VideoLink[];         // liens progressifs many-to-many (Vidéo <-> Morceau/Phase)
}

interface TempoAnchor {
  id: string;
  timestampMs: number;             // temps natif de l'audio où le pulse/la coupe tombe
  bpm: number | null;              // null = « Libre » (silence / break en temps libre)
  startCount: 1|2|3|4|5|6|7|8;     // défaut 1 (ex. 5 pour une entrée en demi-phrase)
  interpolation: 'step' | 'linear';
}

interface Phase {
  id: string; label: string;       // ex. « Shine Explosion », « Partnerwork semi cubain »
  startMs: number; endMs: number;  // élastique ; chevauchements et trous autorisés
  color: string;
}

interface VideoAsset {
  id: string;
  fallbackTitle: string;           // TOUJOURS lisible : « Vidéo du 12 nov. » (jamais d'UUID)
  customTitle?: string;
  tags: string[];
  nativeDurationMs: number;
  sourceSpeedRatio?: number;       // ex. 0.75 si filmé au ralenti ; indépendant de audioTrack
}

interface VideoLink {
  id: string; videoAssetId: string;
  phaseId: string | null;          // épinglage grossier optionnel
  songTimestampMs: number | null;  // « à peu près ici » optionnel
  videoInMs: number | null;        // trim non destructif (Tier 2)
  videoOutMs: number | null;
  anchorBeatVideoMs: number | null; // Tier 3 : frame correspondant au temps fort musical
  syncMode: 'original_speed' | 'match_song_tempo';
}
```

### 3. Les 5 décisions architecturales de la session

- **ADR-001 session (Progressive Formalization)** : aucun prérequis bloquant (un espace fonctionne sans `audioTrack`) ; une vidéo peut avoir plusieurs `VideoLink` sur plusieurs phases ; les trims sont des métadonnées non destructives ; supprimer/redimensionner une Phase ne supprime jamais de vidéo.
- **ADR-002 session (Tempo découplé, moteur de comptes & mashups prof)** : `TempoAnchors` et `Phase`s sont indépendants. À t ≥ `anchor.timestampMs` : `bpm = null` → « Libre » ; sinon `currentCount = (((startCount - 1) + floor((t - timestampMs) / (60000 / bpm))) % 8) + 1`. Tout nouvel anchor réinitialise le cycle mod-8 (absorbe les coupes bâclées, temps forts fractionnaires, entrées sur le « 5 »). Count-in adapté à la phase (ex. 1-2-3-4 avant une entrée sur 5, au tempo cible × vitesse de lecture). Snapping magnétique doux à ±60 ms des temps 1 et 5.
- **ADR-003 session (roue d'intentions à 3 slots)** : remplacer la roue de 7 chambres par 3 modes toujours étiquetés — **Danser** (défaut), **Découper** (waveform, tap-to-beat, boucle BPM 4 mesures, phases élastiques), **Caler** (épinglage multi-phases, trim In/Out, beat sync). Deep-link « Pas encore calée » → Caler pré-rempli.
- **ADR-004 session (charge cognitive & budget de viewport)** : la calibration BPM scoping implicite en boucle de 4 mesures (32 temps) avec métronome optionnel ; les phases rendues en bandeau horizontal de chips ; rail flottant fixe de 3 outils en mode Danser (vitesse, mix/stems, caméra) ; hot-swap des « angles & prises » qui préserve `audio.currentTime` et les boucles.
- (Le 5ᵉ pilier est transversal : **zéro fuite technique** + loi de Hick, cf. §1.5.)

### 4. Diagrammes d'état (Mermaid, issus de la session)

```mermaid
stateDiagram-v2
    [*] --> ChoreographySpace
    state ChoreographySpace {
        [*] --> Danser_Mode : Entrée par défaut
        Danser_Mode --> Decouper_Mode : Wheel -> Découper
        Decouper_Mode --> Danser_Mode : Wheel -> Danser
        Danser_Mode --> Caler_Mode : Wheel -> Caler OU tap « Pas encore calée »
        Caler_Mode --> Danser_Mode : Wheel -> Danser
        Decouper_Mode --> Caler_Mode : Wheel -> Caler
        Caler_Mode --> Decouper_Mode : Wheel -> Découper
    }
```

```mermaid
stateDiagram-v2
    [*] --> Normal_Waveform_View
    Normal_Waveform_View --> Boundary_Bridge_Loop : Tap divider entre phases A & B (2 mes. avant + 2 mes. après)
    Boundary_Bridge_Loop --> Normal_Waveform_View : Pause / Tap hors zone
    Normal_Waveform_View --> Calibration_Sheet_Open : Tap badge BPM de phase OU « + Tempo »
    state Calibration_Sheet_Open {
        [*] --> Scope_4_Measures_Loop
        Scope_4_Measures_Loop --> Tap_Beat_Sampling : Tap « TAPER SUR LE 1 » (4 taps)
        Tap_Beat_Sampling --> Precision_Nudge_Active : BPM initial & timestampMs dérivés
        Scope_4_Measures_Loop --> Precision_Nudge_Active : ±0.5 BPM ou ±20 ms directement
        Precision_Nudge_Active --> Precision_Nudge_Active : startCount (1 | 5 | autre 2..8)
        Precision_Nudge_Active --> Free_Time_Libre : « Libre (sans compte) » (bpm = null)
        Free_Time_Libre --> Precision_Nudge_Active : Réactiver le compte
    }
    Calibration_Sheet_Open --> Normal_Waveform_View : Fermeture (sauvegarde du TempoAnchor)
```

```mermaid
stateDiagram-v2
    [*] --> Tier1_Rough_Pinning
    Tier1_Rough_Pinning --> Tier1_Rough_Pinning : Toggle 0..N chips de phase (0 = Technique générale)
    Tier1_Rough_Pinning --> Tier2_NonDestructive_Trim : Drag handles In/Out (optionnel)
    Tier2_NonDestructive_Trim --> Tier1_Rough_Pinning : Confirmer
    Tier1_Rough_Pinning --> Tier3_Beat_Sync : Tap « Aligner le 1 vidéo » (optionnel)
    Tier2_NonDestructive_Trim --> Tier3_Beat_Sync : Tap « Aligner le 1 vidéo » (optionnel)
    state Tier3_Beat_Sync {
        [*] --> Scrub_To_Pose
        Scrub_To_Pose --> Anchor_Locked : Fixer le 1 vidéo (nudge ±50 ms / Original vs Match tempo)
    }
```

```mermaid
stateDiagram-v2
    [*] --> Transport_Stopped
    Transport_Stopped --> CountIn_Lead : Play/Record (count-in 4 temps adapté à la phase)
    CountIn_Lead --> Active_Playback : Count-in terminé
    state Active_Playback {
        [*] --> Check_Link_Tier
        Check_Link_Tier --> Unsynced_Video_Mode : anchorBeatVideoMs == null
        Check_Link_Tier --> BeatSynced_Video_Mode : anchorBeatVideoMs != null (soft-seek si drift > 60 ms)
        Unsynced_Video_Mode --> HotSwap_Angle : Tap pill « Angles & Prises » (audio jamais reset)
        BeatSynced_Video_Mode --> HotSwap_Angle : Tap pill « Angles & Prises » (audio jamais reset)
        HotSwap_Angle --> Check_Link_Tier : Nouveau VideoLink chargé
    }
    Active_Playback --> Transport_Stopped : Pause / Stop
```

## Conséquences

### Positif

- Gouvernance unique et opposable aux agents de code : schéma de domaine, moteur beat/vidéo découplé, navigation 3 modes.
- Workflow asynchrone et non linéaire supporté dès le jour 1 (espace sans musique, vidéos non ancrées en « Technique générale »).
- Précision progressive (tap-to-beat → ajustements ±0.5 BPM / ±20 ms → beat sync optionnel) sans surcharge de boutons.
- Robustesse aux montages prof (mashups, coupes fractionnaires, entrées sur le « 5 ») via `startCount` et ancres de tempo indépendantes des phases.

### Négatif / risques

- Le découplage Tempo/Phase/VideoLink augmente la complexité du modèle de données et des états de synchro (drift > 60 ms à surveiller).
- « Zéro fuite technique » exige un travail de traduction systématique (titres lisibles, unités masquées).
- Cet ADR-MASTER décrit l'**architecture produit cible** ; il ne remplace pas l'ADR-001 de ce dossier (format des prototypes HTML) qui reste le référentiel de maquetage.

## Références

- Session UX & Product Architecture ReCoDanse du 6 décembre 2026 (PDF, 14 p.) : ADR-MASTER, ADR-001 à ADR-005 de session, diagrammes d'état, 3 jeux de maquettes UI générés
- `audit.md`, `ux-scenarios.md`, `plan-taches.md` — audit et scénarios des prototypes existants
