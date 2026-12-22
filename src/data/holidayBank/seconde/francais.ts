import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const S7 = 'seconde_a_francais_ch1_production_ecrite_analyse_sujet';
const S8 = 'seconde_a_francais_ee_pe_s8_organiser_argumentation';
const S9 = 'seconde_a_francais_ee_pe_s9_paragraphe_argumentatif';
const S10 = 'seconde_a_francais_ee_pe_s10_introduction_conclusion';
const COMM = 'seconde_a_francais_ch2_commentaire_compose_analyse_libelle';

const items: HolidayBankItem[] = [
  // ── Analyser le sujet ──
  q('2de_fr_s7_01', S7, r`Sujet : « Selon un auteur, l'école ne sert à rien dans la vie. Réfutez cette opinion à l'aide d'arguments précis. » Que demande la consigne ?`,
    [r`Soutenir l'auteur`, r`Contredire l'auteur, montrer qu'il a tort`, r`Résumer l'opinion de l'auteur`, r`Raconter sa vie à l'école`], 1,
    r`« Réfuter », c'est contredire. « Étayer », c'est soutenir. Se tromper de verbe, c'est faire un contresens complet.`),
  q('2de_fr_s7_02', S7, r`Dans quel ordre analyse-t-on un sujet de production écrite ?`,
    [r`Idées en vrac, mots-clés, reformulation`, r`Mots-clés, leur sens, reformulation de l'opinion, puis recherche d'idées`, r`Introduction, conclusion, mots-clés`, r`Reformulation, plan, mots-clés`], 1,
    r`On repère les mots-clés, on les explique, on reformule l'opinion : si on sait la reformuler, on a compris le sujet. Ensuite seulement, on cherche des idées.`),
  q('2de_fr_s7_03', S7, r`Vrai ou faux : pendant la recherche des idées, on les classe tout de suite dans l'ordre du devoir.`,
    VF, 1,
    r`Faux : on trouve d'abord beaucoup d'idées, en vrac, dans plusieurs domaines. Le classement vient à l'étape suivante.`),

  // ── Organiser l'argumentation ──
  q('2de_fr_s8_01', S8, r`Quelle est la différence entre un argument et un exemple ?`,
    [r`Aucune`, r`L'argument est une idée générale ; l'exemple est un cas concret qui l'illustre`, r`L'exemple est plus général que l'argument`, r`L'argument est toujours une citation`], 1,
    r`« Internet permet de s'instruire » est un argument ; « un élève qui révise ses cours sur son téléphone » est un exemple.`),
  q('2de_fr_s8_02', S8, r`Dans quel ordre présente-t-on les arguments ?`,
    [r`Du plus pertinent au moins pertinent`, r`Du moins pertinent au plus pertinent`, r`Au hasard`, r`Par ordre alphabétique`], 1,
    r`On garde l'argument le plus fort pour la fin, pour convaincre le lecteur.`),
  q('2de_fr_s8_03', S8, r`Comment transforme-t-on des idées trouvées en vrac en arguments ?`,
    [r`On les recopie dans l'ordre où on les a trouvées`, r`On les regroupe par domaine ; chaque domaine devient un argument`, r`On garde seulement la première`, r`On les met toutes dans l'introduction`], 1,
    r`Idées en vrac, puis regroupées par domaine (santé, école, économie…), puis chaque domaine devient un argument.`),

  // ── Le paragraphe argumentatif ──
  q('2de_fr_s9_01', S9, r`Quel est l'ordre des étapes d'un paragraphe argumentatif ?`,
    [r`Illustration, argument, conclusion, explication`, r`Argument, explication, illustration, phrase de conclusion`, r`Conclusion, argument, illustration`, r`Explication, conclusion, argument`], 1,
    r`Argument, explication, illustration (l'exemple), puis phrase de conclusion. Des connecteurs guident le lecteur : D'abord, En effet, Par exemple, Ainsi.`),
  q('2de_fr_s9_02', S9, r`Quel connecteur introduit l'ILLUSTRATION dans un paragraphe argumentatif ?`,
    [r`« Ainsi »`, r`« En effet »`, r`« Par exemple »`, r`« D'abord »`], 2,
    r`« D'abord » annonce l'argument, « En effet » l'explication, « Par exemple » l'illustration, « Ainsi » la conclusion du paragraphe.`),
  q('2de_fr_s9_03', S9, r`Pour réfuter une opinion, que faut-il écrire avant le premier argument ?`,
    [r`Rien, on commence directement`, r`Le rappel de la thèse de l'auteur, puis la thèse contraire introduite par « Cependant… »`, r`La conclusion du devoir`, r`Un exemple`], 1,
    r`On rappelle ce que pense l'auteur, puis on annonce qu'on va le contredire (« Cependant… »), et on développe ensuite les arguments.`),

  // ── Introduction et conclusion ──
  q('2de_fr_s10_01', S10, r`Que contient l'introduction d'une production écrite ?`,
    [r`Tous les arguments développés`, r`Une phrase d'accroche (auteur, source, citation), puis l'annonce de la position et du plan`, r`Seulement l'opinion personnelle`, r`Un exemple détaillé`], 1,
    r`Introduction : accroche avec le sujet, puis annonce de la position défendue et du plan.`),
  q('2de_fr_s10_02', S10, r`Que contient la conclusion d'une production écrite ?`,
    [r`Un nouvel argument`, r`Le bilan de ce qu'on a démontré, puis une ouverture (une question qui élargit)`, r`Le recopiage de l'introduction`, r`Un exemple oublié`], 1,
    r`Conclusion : bilan + ouverture. On n'y ajoute pas de nouvel argument.`),

  // ── Commentaire composé : analyser le libellé ──
  q('2de_fr_comm_01', COMM, r`Que contient le libellé d'un commentaire composé ?`,
    [r`Seulement le titre du texte`, r`Une consigne (ce qu'il faut faire) et des centres d'intérêt (les pistes de lecture)`, r`Le plan rédigé`, r`La biographie de l'auteur`], 1,
    r`Libellé = consigne + centres d'intérêt. On explique chaque centre et on cherche le lien logique entre eux.`),
  q('2de_fr_comm_02', COMM, r`Quel est l'ordre du travail sur un indice du texte ?`,
    [r`Interprétation, indice, analyse`, r`Indice (les mots du texte), analyse (le nom du procédé), interprétation (l'effet de sens)`, r`Analyse, interprétation, indice`, r`Indice seulement`], 1,
    r`Indice, analyse, interprétation : jamais l'un sans les deux autres.`),
  q('2de_fr_comm_03', COMM, r`Dans un poème, le poète écrit à l'IMPÉRATIF : « Seigneur, donnez-moi la force. » Quel sens a ce mode ?`,
    [r`Un bilan de vie achevée`, r`Une prière, une supplication`, r`Un simple souhait au subjonctif`, r`Un récit au passé`], 1,
    r`Les temps et modes ont un sens : passé composé = bilan d'une vie achevée ; impératif = prière ; subjonctif = souhait.`),
  q('2de_fr_comm_04', COMM, r`On relève les mots « apathie », « peine » et « prison ». Comment nomme-t-on ce relevé ?`,
    [r`Par le nombre de mots`, r`Par le thème commun des mots : le champ lexical de la souffrance, de l'enfermement`, r`Par la première lettre des mots`, r`Par le titre du poème`], 1,
    r`Un champ lexical se nomme par le thème commun des mots, puis on dit ce qu'il révèle de l'état du poète.`),
  q('2de_fr_comm_05', COMM, r`Vrai ou faux : une citation du texte peut être recopiée approximativement, avec ses propres mots.`,
    VF, 1,
    r`Faux : une citation se recopie exactement, entre guillemets. Une faute de citation fait perdre la confiance du correcteur.`),
];

export default items;
