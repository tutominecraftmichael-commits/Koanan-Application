/**
 * Mapping des fichiers PNG officiels des mascottes Koné (peluche) et Konan (cube bleu).
 * Déposer les PNG dans `public/widgets/<nom-du-fichier>` : ils se chargent automatiquement.
 * Aucun dessin SVG/CSS façon IA : si un PNG manque encore, un bloc propre et sobre s'affiche.
 */
import type { WidgetImageKey } from './widgetTypes';

export interface WidgetAssetMeta {
  imageKey: WidgetImageKey;
  src: string;
  alt: string;
  mascot: 'Koné' | 'Konan' | 'Konan & Koné';
  badgeLabel: string;
  fallbackBg: string;
}

export const WIDGET_ASSETS_BASE_PATH = '/widgets';

export const WIDGET_ASSETS: Record<WidgetImageKey, WidgetAssetMeta> = {
  'kone-happy.png': {
    imageKey: 'kone-happy.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/kone-happy.png`,
    alt: 'Koné joyeux avec la bougie allumée',
    mascot: 'Koné',
    badgeLabel: 'Koné',
    fallbackBg: '#1E3A5F',
  },
  'konan-happy.png': {
    imageKey: 'konan-happy.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/konan-happy.png`,
    alt: 'Konan satisfait avec la bougie allumée',
    mascot: 'Konan',
    badgeLabel: 'Konan',
    fallbackBg: '#1E3A5F',
  },
  'duo-happy.png': {
    imageKey: 'duo-happy.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/duo-happy.png`,
    alt: 'Konan et Koné célèbrent la série validée',
    mascot: 'Konan & Koné',
    badgeLabel: 'Duo',
    fallbackBg: '#1D4ED8',
  },
  'duo-resume.png': {
    imageKey: 'duo-resume.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/duo-resume.png`,
    alt: 'Konan et Koné t’invitent à reprendre ton cours',
    mascot: 'Konan & Koné',
    badgeLabel: 'Duo',
    fallbackBg: '#172554',
  },
  'konan-zen.png': {
    imageKey: 'konan-zen.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/konan-zen.png`,
    alt: 'Konan zen et patient',
    mascot: 'Konan',
    badgeLabel: 'Konan',
    fallbackBg: '#184242',
  },
  'konan-sad.png': {
    imageKey: 'konan-sad.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/konan-sad.png`,
    alt: 'Konan triste pendant ton absence',
    mascot: 'Konan',
    badgeLabel: 'Konan',
    fallbackBg: '#1E293B',
  },
  'kone-sad-pleading.png': {
    imageKey: 'kone-sad-pleading.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/kone-sad-pleading.png`,
    alt: 'Koné suppliant',
    mascot: 'Koné',
    badgeLabel: 'Koné',
    fallbackBg: '#1E293B',
  },
  'kone-sad-screen.png': {
    imageKey: 'kone-sad-screen.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/kone-sad-screen.png`,
    alt: 'Koné triste contre l’écran',
    mascot: 'Koné',
    badgeLabel: 'Koné',
    fallbackBg: '#1E293B',
  },
  'kone-sad-tears-lake.png': {
    imageKey: 'kone-sad-tears-lake.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/kone-sad-tears-lake.png`,
    alt: 'Koné dans un lac de larmes',
    mascot: 'Koné',
    badgeLabel: 'Koné',
    fallbackBg: '#1E293B',
  },
  'kone-annoyed-orange.png': {
    imageKey: 'kone-annoyed-orange.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/kone-annoyed-orange.png`,
    alt: 'Koné agacé en orange',
    mascot: 'Koné',
    badgeLabel: 'Koné',
    fallbackBg: '#4A2511',
  },
  'duo-annoyed.png': {
    imageKey: 'duo-annoyed.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/duo-annoyed.png`,
    alt: 'Konan et Koné agacés au rappel du soir',
    mascot: 'Konan & Koné',
    badgeLabel: 'Duo',
    fallbackBg: '#4A2511',
  },
  'kone-angry-red.png': {
    imageKey: 'kone-angry-red.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/kone-angry-red.png`,
    alt: 'Koné fâché en rouge',
    mascot: 'Koné',
    badgeLabel: 'Koné',
    fallbackBg: '#5C141D',
  },
  'duo-alert.png': {
    imageKey: 'duo-alert.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/duo-alert.png`,
    alt: 'Konan et Koné en dernier avertissement',
    mascot: 'Konan & Koné',
    badgeLabel: 'Duo',
    fallbackBg: '#5C141D',
  },
  'konan-alert-night.png': {
    imageKey: 'konan-alert-night.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/konan-alert-night.png`,
    alt: 'Konan en alerte nocturne',
    mascot: 'Konan',
    badgeLabel: 'Konan',
    fallbackBg: '#0F172A',
  },
  'konan-alert-flames.png': {
    imageKey: 'konan-alert-flames.png',
    src: `${WIDGET_ASSETS_BASE_PATH}/konan-alert-flames.png`,
    alt: 'Konan devant les flammes en série critique',
    mascot: 'Konan',
    badgeLabel: 'Konan',
    fallbackBg: '#3B1219',
  },
};

export function getWidgetAsset(imageKey: WidgetImageKey): WidgetAssetMeta {
  return WIDGET_ASSETS[imageKey];
}
