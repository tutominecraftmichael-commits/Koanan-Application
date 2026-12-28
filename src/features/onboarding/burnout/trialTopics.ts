/**
 * Leçon d'essai avant l'inscription (fondateur, 2026-12-28) : pour chaque classe, les sujets proposés à
 * « Qu'est-ce qui te bloque en ce moment ? ». Chaque sujet ouvre une VRAIE mini-leçon du programme ; celles qui ont une
 * explication animée AVEC SA VOIX passent en premier quand la classe en a (c'est ce que KONAN a de mieux à montrer).
 * `npm run check:cours` (checkCourses) refuse un sujet dont la mini-leçon n'existe plus dans cette classe.
 */
import type { CurriculumGradeLevel, StemSubCategory, StemSubjectId } from '../../../lib/curriculum/types';

export interface TrialTopic {
  /** Le sujet, avec les mots de l'élève */
  label: string;
  /** Nom de la matière affiché */
  subject: string;
  subjectId: StemSubjectId;
  volet: StemSubCategory;
  pointId: string;
}

const maths = (volet: 'numerique' | 'geometrie', label: string, pointId: string): TrialTopic => ({ label, subject: 'Mathématiques', subjectId: 'maths', volet, pointId });
const physique = (label: string, pointId: string): TrialTopic => ({ label, subject: 'Physique', subjectId: 'physique_chimie', volet: 'physique', pointId });
const chimie = (label: string, pointId: string): TrialTopic => ({ label, subject: 'Chimie', subjectId: 'physique_chimie', volet: 'chimie', pointId });
const svt = (label: string, pointId: string): TrialTopic => ({ label, subject: 'SVT', subjectId: 'svt', volet: 'svt', pointId });
const francais = (label: string, pointId: string): TrialTopic => ({ label, subject: 'Français', subjectId: 'francais', volet: 'francais', pointId });
const philo = (label: string, pointId: string): TrialTopic => ({ label, subject: 'Philosophie', subjectId: 'philosophie', volet: 'philosophie', pointId });
const lmd = (id: string, subject: string, label: string, pointId: string): TrialTopic => ({ label, subject, subjectId: id as StemSubjectId, volet: id as StemSubCategory, pointId });

const COMMENTAIRE_1RE = francais('Le commentaire composé : par où commencer ?', 'premiere_a1_francais_ee_l01_commentaire_compose_p01');
const DISSERTATION_PHILO = philo('La dissertation : comprendre le sujet', 'terminale_philo_methodologie_l01_dissertation_p01');

const CONDENSATEUR = physique('Le condensateur : comment il se charge', 'premiere_c_physique_l04_condensateur_p01');

const PREMIERE_A: TrialTopic[] = [
  maths('numerique', 'Le discriminant Δ : à quoi il sert', 'premiere_a1_maths_numerique_l01_equations_inequations_dans_r_p02'),
  COMMENTAIRE_1RE,
  philo('L’introduction d’une dissertation', 'premiere_philo_methodologie_l05_introduction_dissertation_p01'),
  svt('Le chien de Pavlov et le réflexe conditionnel', 'premiere_a1_svt_l01_reflexe_conditionnel_p01'),
];

const TERMINALE_A: TrialTopic[] = [
  DISSERTATION_PHILO,
  maths('numerique', 'Les suites arithmétiques', 'terminale_a1_maths_numerique_l05_suites_numeriques_p01'),
  francais('La dissertation littéraire : analyser le sujet', 'terminale_a1_francais_ee_l01_dissertation_litteraire_p01'),
  svt('Les groupes sanguins A, B, AB et O', 'terminale_a1_svt_l05_heredite_sexe_groupe_sanguin_p01'),
];

const TERMINALE_CD: TrialTopic[] = [
  physique('Le projectile : pourquoi sa trajectoire est courbe', 'terminale_c_physique_l04_champs_g_e_p03'),
  maths('numerique', 'Les suites arithmétiques et géométriques', 'terminale_c_maths_numerique_l09_suites_p01'),
  svt('Comment le VIH infecte une cellule', 'terminale_c_svt_l06_infection_vih_p02'),
  DISSERTATION_PHILO,
];

export const TRIAL_TOPICS: Partial<Record<CurriculumGradeLevel, TrialTopic[]>> = {
  seconde_a: [
    maths('numerique', 'Les pourcentages : hausse et baisse', 'seconde_a_maths_ch1_p5'),
    svt('Le réflexe : le trajet du message nerveux', 'seconde_a_svt_ch1_p1'),
    francais('L’introduction de la production écrite', 'seconde_a_francais_ee_pe_s10_p01'),
    francais('La comparaison et la métaphore', 'seconde_a_francais_pl_l05_figures_analogie_substitution_p02'),
  ],
  seconde_c: [
    physique('Calculer une vitesse moyenne', 'seconde_c_physique_ch1_p5_vitesse_moyenne'),
    maths('geometrie', 'Les vecteurs du plan', 'seconde_c_maths_geometrie_l01_vecteurs_points_p01'),
    svt('La mitose : comment une cellule se divise', 'seconde_c_svt_ch9_p1_etapes_mitose_cytodierese'),
    maths('numerique', 'Images et antécédents d’une fonction', 'seconde_c_maths_numerique_ch1_p1_definition_image_antecedent'),
  ],
  premiere_a1: PREMIERE_A,
  premiere_a2: PREMIERE_A,
  premiere_c: [
    CONDENSATEUR,
    maths('numerique', 'Le discriminant Δ et les solutions', 'premiere_c_maths_numerique_l01_equations_inequations_second_degre_p01'),
    chimie('La pile Daniell : d’où vient le courant ?', 'premiere_c_chimie_l08_classification_quantitative_p02'),
    COMMENTAIRE_1RE,
  ],
  premiere_d: [
    CONDENSATEUR,
    maths('numerique', 'Le discriminant Δ et les solutions', 'premiere_d_maths_numerique_l01_equations_inequations_second_degre_p01'),
    svt('Les plaques bougent : la preuve au fond des océans', 'premiere_d_svt_l07_mouvements_plaques_lithospheriques_p02'),
    COMMENTAIRE_1RE,
  ],
  terminale_a1: TERMINALE_A,
  terminale_a2: TERMINALE_A,
  terminale_c: TERMINALE_CD,
  terminale_d: TERMINALE_CD,
  lmd_entd_l1: [
    lmd('lmd_algorithmique', 'Algorithmique', 'Algorithme, variables et constantes', 'lmd_entd_l1_algo_ch1_p1'),
    lmd('lmd_compta_generale', 'Comptabilité générale', 'À quoi sert la comptabilité ?', 'lmd_entd_l1_compta_generale_ch1_p1'),
    lmd('lmd_microeconomie', 'Microéconomie', 'La rareté et les choix en économie', 'lmd_entd_l1_microeconomie_ch1_p1'),
    lmd('lmd_stat_descriptive', 'Statistique', 'Les types de variables en statistique', 'lmd_entd_l1_stat_ch1_p1'),
  ],
  lmd_entd_l2: [
    lmd('lmd_marketing_digital', 'Marketing digital', 'Ce que le digital change au marketing', 'lmd_entd_l2_marketing_digital_ch1_p1'),
    lmd('lmd_finances_publiques', 'Finances publiques', 'À quoi servent les finances publiques ?', 'lmd_entd_l2_finances_publiques_ch1_p1'),
    lmd('lmd_droit_penal_affaires', 'Droit pénal', 'Le droit pénal des affaires', 'lmd_entd_l2_droit_penal_ch1_p1'),
    lmd('lmd_management_grh', 'Management et GRH', 'Le rôle de la GRH', 'lmd_entd_l2_management_grh_ch1_p1'),
  ],
  lmd_srit_l1: [
    lmd('lmd_electronique_numerique', 'Électronique numérique', 'Passer du décimal au binaire', 'lmd_srit_l1_elecnum_ch1_p1'),
    lmd('lmd_algo_python', 'Python', 'Les types et les opérateurs en Python', 'lmd_srit_l1_python_ch1_p1'),
    lmd('lmd_electrocinetique', 'Électrocinétique', 'Courant, tension et conventions', 'lmd_srit_l1_electrocine_ch1_p1'),
    lmd('lmd_logique_math', 'Logique', 'Les tables de vérité', 'lmd_entd_l1_logique_ch1_p1'),
  ],
  lmd_srit_l2: [
    lmd('lmd_bases_donnees', 'Bases de données', 'Pourquoi une base de données plutôt que des fichiers ?', 'lmd_srit_l2_bases_donnees_ch1_p1'),
    lmd('lmd_microcontroleur', 'Microprocesseurs', 'Microprocesseur ou microcontrôleur ?', 'lmd_srit_l2_micro_ch1_p1'),
    lmd('lmd_thermodynamique', 'Thermodynamique', 'Système et variables d’état', 'lmd_srit_l2_thermo_ch1_p1'),
    lmd('lmd_filtrage_analogique', 'Filtrage', 'Les matrices d’un quadripôle', 'lmd_srit_l2_filtrage_ch1_p1'),
  ],
};
