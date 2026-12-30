/**
 * Quelles mini-leçons ont une explication animée (clé = id de la mini-leçon dans le cours). Le code de chaque
 * explication (dessins, scénario) n'est chargé qu'au moment de l'ouvrir : l'appli ne grossit pas.
 * L'explication EST la mini-leçon (fondateur, 2026-12-23) : à la fin, la mini-leçon est validée ; les révisions,
 * elles, restent des questions.
 */
import { HISTORY_LESSONS } from './history/list';
import type { ExplainerDef } from './types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loader = () => Promise<ExplainerDef<any>>;

const LOADERS: Record<string, Loader> = {
  seconde_c_physique_ch1_p1_relativite_du_mouvement: () => import('./lessons/relativeMotion').then((m) => m.relativeMotionExplainer),
  seconde_c_physique_ch1_p2_trois_referentiels_classiques: () => import('./lessons/referenceFrames').then((m) => m.referenceFramesExplainer),
  seconde_c_physique_ch1_p3_vecteur_position_espace: () => import('./lessons/positionVector').then((m) => m.positionVectorExplainer),
  seconde_c_physique_ch1_p4_trajectoire_et_temps: () => import('./lessons/timeAndPath').then((m) => m.timeAndPathExplainer),
  seconde_c_physique_ch1_p5_vitesse_moyenne: () => import('./lessons/averageSpeed').then((m) => m.averageSpeedExplainer),
  seconde_c_physique_ch1_p6_conversion_unites_vitesse: () => import('./lessons/speedUnits').then((m) => m.speedUnitsExplainer),
  seconde_c_physique_ch1_p7_chronophotographie: () => import('./lessons/chronophotography').then((m) => m.chronophotographyExplainer),
  seconde_c_physique_ch1_p8_vitesse_instantanee: () => import('./lessons/instantSpeed').then((m) => m.instantSpeedExplainer),
  seconde_c_physique_ch1_p9_vecteur_vitesse_caracteristiques: () => import('./lessons/velocityVector').then((m) => m.velocityVectorExplainer),
  seconde_c_physique_ch1_p10_mouvement_rectiligne_uniforme: () => import('./lessons/uniformMotion').then((m) => m.uniformMotionExplainer),
  seconde_c_physique_ch1_p11_mouvements_rectilignes_varies: () => import('./lessons/variedMotion').then((m) => m.variedMotionExplainer),
  seconde_c_physique_ch1_p12_mouvement_circulaire_uniforme: () => import('./lessons/circularMotion').then((m) => m.circularMotionExplainer),
  seconde_c_physique_ch2_p1_effets_force_ressort: () => import('./lessons/forceSpring').then((m) => m.forceSpringExplainer),
  seconde_c_physique_ch2_p2_actions_reparties_archimede_actions_reciproques: () => import('./lessons/buoyancy').then((m) => m.buoyancyExplainer),
  seconde_c_physique_ch3_p1_equilibre_deux_forces_types: () => import('./lessons/twoForces').then((m) => m.twoForcesExplainer),
  seconde_c_physique_ch9_p1_conducteur_ohmique_loi_ohm_associations: () => import('./lessons/ohmLaw').then((m) => m.ohmLawExplainer),
  seconde_c_physique_ch9_p2_dipoles_non_lineaires_diodes_lampe: () => import('./lessons/diodes').then((m) => m.diodesExplainer),
  // Mini-leçons ciblées (fondateur, 2026-12-26 : seulement celles où il faut VOIR une expérience ou un phénomène).
  terminale_c_physique_l04_champs_g_e_p03: () => import('./lessons/projectile').then((m) => m.projectileExplainer),
  terminale_c_physique_l04_champs_g_e_p05: () => import('./lessons/chargedParticle').then((m) => m.chargedParticleExplainer),
  terminale_c_physique_l05_oscillations_p03: () => import('./lessons/oscillator').then((m) => m.oscillatorExplainer),
  terminale_c_physique_l08_loi_laplace_p01: () => import('./lessons/laplace').then((m) => m.laplaceExplainer),
  terminale_c_physique_l09_induction_p02: () => import('./lessons/induction').then((m) => m.inductionExplainer),
  terminale_c_physique_l10_auto_induction_p01: () => import('./lessons/selfInduction').then((m) => m.selfInductionExplainer),
  terminale_c_physique_l14_resonance_p01: () => import('./lessons/resonance').then((m) => m.resonanceExplainer),
  terminale_c_physique_l16_modele_ondulatoire_p03: () => import('./lessons/young').then((m) => m.youngExplainer),
  terminale_c_physique_l17_modele_corpusculaire_p01: () => import('./lessons/photoelectric').then((m) => m.photoelectricExplainer),
  terminale_c_physique_l18_nucleaires_spontanees_p05: () => import('./lessons/decay').then((m) => m.decayExplainer),
  terminale_c_chimie_l11_dosage_p05: () => import('./lessons/dosagePh').then((m) => m.dosagePhExplainer),
  premiere_c_physique_l05_lentilles_minces_p04: () => import('./lessons/lens').then((m) => m.lensExplainer),
  premiere_c_physique_l13_reflexion_refraction_p03: () => import('./lessons/refraction').then((m) => m.refractionExplainer),
  premiere_c_physique_l09_energie_mecanique_p03: () => import('./lessons/energy').then((m) => m.energyExplainer),
  premiere_c_physique_l04_condensateur_p01: () => import('./lessons/capacitor').then((m) => m.capacitorExplainer),
  premiere_c_chimie_l08_classification_quantitative_p02: () => import('./lessons/daniell').then((m) => m.daniellExplainer),
  premiere_c_chimie_l11_electrolyse_p01: () => import('./lessons/electrolysis').then((m) => m.electrolysisExplainer),
  seconde_c_svt_ch9_p1_etapes_mitose_cytodierese: () => import('./lessons/mitosis').then((m) => m.mitosisExplainer),
  seconde_c_svt_ch11_p2_osmose_pression_osmotique_dutrochet: () => import('./lessons/osmosis').then((m) => m.osmosisExplainer),
  premiere_c_svt_l01_structure_interne_globe_terrestre_p02: () => import('./lessons/seismic').then((m) => m.seismicExplainer),
  premiere_d_svt_l06_activites_internes_globe_terrestre_p03: () => import('./lessons/seismic').then((m) => m.seismicExplainer),
  premiere_d_svt_l07_mouvements_plaques_lithospheriques_p02: () => import('./lessons/oceanFloor').then((m) => m.oceanFloorExplainer),
  premiere_c_svt_l06_synthese_proteines_p04: () => import('./lessons/translation').then((m) => m.translationExplainer),
  premiere_d_svt_l05_synthese_proteines_p04: () => import('./lessons/translation').then((m) => m.translationExplainer),
  premiere_d_svt_l03_gametogenese_p04: () => import('./lessons/meiosis').then((m) => m.meiosisExplainer),
  terminale_c_svt_l01_communication_nerveuse_p03: () => import('./lessons/actionPotential').then((m) => m.actionPotentialExplainer),
  terminale_d_svt_l02_fonctionnement_tissu_nerveux_p03: () => import('./lessons/actionPotential').then((m) => m.actionPotentialExplainer),
  terminale_c_svt_l01_communication_nerveuse_p06: () => import('./lessons/synapse').then((m) => m.synapseExplainer),
  terminale_d_svt_l02_fonctionnement_tissu_nerveux_p07: () => import('./lessons/synapse').then((m) => m.synapseExplainer),
  terminale_c_svt_l04_utilisation_energie_cellule_musculaire_p02: () => import('./lessons/contraction').then((m) => m.contractionExplainer),
  terminale_d_svt_l03_fonctionnement_muscle_strie_p02: () => import('./lessons/contraction').then((m) => m.contractionExplainer),
  // LMD (fondateur, 2026-12-28 : « commence les animations »)
  lmd_srit_l1_pde_c3_p1: () => import('./lessons/junction').then((m) => m.junctionExplainer),
  lmd_srit_l1_elecnum_ch3_p2: () => import('./lessons/flipFlops').then((m) => m.flipFlopsExplainer),
  lmd_srit_l2_filtrage_ch2_p4: () => import('./lessons/bode').then((m) => m.bodeExplainer),
  lmd_srit_l2_thermo_ch4_p2: () => import('./lessons/carnot').then((m) => m.carnotExplainer),
  lmd_entd_l1_reseaux_ch2_p1: () => import('./lessons/encapsulation').then((m) => m.encapsulationExplainer),
  lmd_entd_l1_microeconomie_ch1_p3: () => import('./lessons/market').then((m) => m.marketExplainer),
  lmd_entd_l1_algo_ch4_p3: () => import('./lessons/searchSort').then((m) => m.searchSortExplainer),
  lmd_entd_l2_analyse_convexe_ch5_p1: () => import('./lessons/gradient').then((m) => m.gradientExplainer),
};

export function hasExplainer(pointId: string | undefined): boolean {
  return !!pointId && (pointId in LOADERS || pointId in HISTORY_LESSONS);
}

/** Les explications d'histoire-géo se regardent et se lisent : pas de voix (fondateur, 2026-12-30). */
export function hasVoice(pointId: string | undefined): boolean {
  return !!pointId && !pointId.includes('_hg_');
}

export function loadExplainer(pointId: string): Promise<ExplainerDef<unknown>> | null {
  const story = HISTORY_LESSONS[pointId];
  const load: Loader | undefined = story ? () => import('./history/build').then((m) => m.loadHistory(pointId, story)) : LOADERS[pointId];
  return load ? load() : null;
}

const SEEN_PREFIX = 'konan_seen_explainers_v1_';

function readSeen(userId: string): Set<string> {
  try {
    const arr = JSON.parse(localStorage.getItem(`${SEEN_PREFIX}${userId}`) || '[]');
    return new Set(Array.isArray(arr) ? arr.filter((x) => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
}

export function hasSeenExplainer(userId: string, pointId: string): boolean {
  return readSeen(userId).has(pointId);
}

export function markExplainerSeen(userId: string, pointId: string): void {
  try {
    const set = readSeen(userId);
    set.add(pointId);
    localStorage.setItem(`${SEEN_PREFIX}${userId}`, JSON.stringify([...set]));
  } catch {
    /* stockage plein ou indisponible : sans gravité */
  }
}
