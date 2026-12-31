/** Mini-leçons animées écrites en scénario (histoire-géo, supérieur) : id dans le cours → scénario, chargé à l'ouverture. */
import type { HistoryLesson } from './types';

export const HISTORY_LESSONS: Record<string, () => Promise<{ default: HistoryLesson }>> = {
  // Seconde
  seconde_a_hg_histoire_t2_l05_traites_des_noirs_p04: () => import('./lessons/commerceTriangulaire'),
  seconde_a_hg_histoire_t3_l02_peuples_ci_p04: () => import('./lessons/migrationsCi'),
  // Première
  premiere_hg_histoire_t2_l01_imperialisme_congres_berlin_p04: () => import('./lessons/berlinResolutions'),
  premiere_hg_histoire_t2_l01_imperialisme_congres_berlin_p05: () => import('./lessons/berlinConsequences'),
  premiere_hg_histoire_t2_l02_resistances_conquetes_afrique_p02: () => import('./lessons/samory'),
  premiere_hg_histoire_t3_l01_premiere_guerre_mondiale_p01: () => import('./lessons/rivalitesTerritoires'),
  premiere_hg_histoire_t3_l01_premiere_guerre_mondiale_p02: () => import('./lessons/weltpolitik'),
  premiere_hg_histoire_t3_l01_premiere_guerre_mondiale_p03: () => import('./lessons/alliances1914'),
  premiere_hg_histoire_t3_l01_premiere_guerre_mondiale_p04: () => import('./lessons/nationalismes1914'),
  premiere_hg_histoire_t3_l01_premiere_guerre_mondiale_p05: () => import('./lessons/sarajevo'),
  premiere_hg_histoire_t3_l01_premiere_guerre_mondiale_p06: () => import('./lessons/pertes1918'),
  premiere_hg_histoire_t3_l01_premiere_guerre_mondiale_p07: () => import('./lessons/versailles1919'),
  premiere_hg_histoire_t3_l02_deuxieme_guerre_mondiale_p01: () => import('./lessons/rearmement'),
  premiere_hg_histoire_t3_l02_deuxieme_guerre_mondiale_p02: () => import('./lessons/crise1929'),
  premiere_hg_histoire_t3_l02_deuxieme_guerre_mondiale_p03: () => import('./lessons/espaceVital'),
  premiere_hg_histoire_t3_l02_deuxieme_guerre_mondiale_p04: () => import('./lessons/passivite'),
  premiere_hg_histoire_t3_l02_deuxieme_guerre_mondiale_p05: () => import('./lessons/axeAllies'),
  premiere_hg_histoire_t3_l02_deuxieme_guerre_mondiale_p06: () => import('./lessons/pologne1939'),
  premiere_hg_histoire_t3_l02_deuxieme_guerre_mondiale_p07: () => import('./lessons/bilanHumain1945'),
  premiere_hg_histoire_t3_l02_deuxieme_guerre_mondiale_p08: () => import('./lessons/destructions1945'),
  premiere_hg_histoire_t3_l02_deuxieme_guerre_mondiale_p09: () => import('./lessons/ordre1945'),
  premiere_hg_geographie_t1_l01_dynamisme_demographique_ci_p03: () => import('./lessons/pyramideAges'),
  // Terminale
  terminale_hg_histoire_t1_l02_bipolarisation_p01: () => import('./lessons/rupture1947'),
  terminale_hg_histoire_t1_l02_bipolarisation_p02: () => import('./lessons/deuxBlocs'),
  terminale_hg_histoire_t1_l02_bipolarisation_p03: () => import('./lessons/berlinCuba'),
  terminale_hg_histoire_t1_l02_bipolarisation_p04: () => import('./lessons/detente'),
  terminale_hg_histoire_t1_l02_bipolarisation_p05: () => import('./lessons/vietnam'),
  terminale_hg_histoire_t1_l02_bipolarisation_p06: () => import('./lessons/finUrss'),
  terminale_hg_histoire_t2_l02_accession_ci_independance_p06: () => import('./lessons/independanceCi'),
  terminale_hg_histoire_t2_l03_algerie_independance_p05: () => import('./lessons/algerie'),
  // Supérieur : ENTD 1
  lmd_entd_l1_reseaux_ch5_p1: () => import('./superieur/tcpUdp'),
  lmd_entd_l1_macroeconomie_ch1_p2: () => import('./superieur/circuit'),
  lmd_entd_l1_banque_ch3_p1: () => import('./superieur/creationMonetaire'),
  // Supérieur : SRIT 1
  lmd_srit_l1_archi_ch1_p1: () => import('./superieur/vonNeumann'),
  lmd_srit_l1_archi_ch6_p2: () => import('./superieur/pipeline'),
  // Supérieur : SRIT 2
  lmd_srit_l2_bases_donnees_ch5_p2: () => import('./superieur/jointure'),
  lmd_srit_l2_micro_ch2_p5: () => import('./superieur/interruptions'),
  // Supérieur : ENTD 2
  lmd_entd_l2_referencement_web_ch2_p2: () => import('./superieur/pageRank'),
  lmd_entd_l2_finances_publiques_ch3_p2: () => import('./superieur/tva'),
  lmd_entd_l2_environnement_ch3_p2: () => import('./superieur/iaEnergie'),
  lmd_entd_l2_droit_penal_ch10_p1: () => import('./superieur/blanchiment'),
};
