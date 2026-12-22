import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const DISS = 'terminale_a1_francais_ee_l01_dissertation_litteraire';
const COMM = 'terminale_a1_francais_ee_l02_commentaire_compose';
const RES = 'terminale_a1_francais_ee_l03_resume_texte_argumentatif';

const SUJET = r`« Le roman est un miroir que l'on promène le long d'un chemin. » Expliquez et discutez cette affirmation à l'aide d'exemples précis.`;

const items: HolidayBankItem[] = [
  // ── La dissertation littéraire ──
  q('tle_fr_diss_01', DISS, r`Sujet : ${SUJET} Quel type de plan la consigne impose-t-elle ?`,
    [r`Un plan analytique en trois parties`, r`Un plan dialectique : thèse, puis antithèse`, r`Un plan thématique sans discussion`, r`Un plan chronologique des œuvres citées`], 1,
    r`« Expliquez » demande de justifier la pensée de l'auteur (thèse) ; « discutez » demande d'en montrer les limites (antithèse). Le plan dialectique s'impose.`),
  q('tle_fr_diss_02', DISS, r`Sujet : ${SUJET} Quelle partie du sujet est l'INFORMATION (le thème et la thèse) ?`,
    [r`« Expliquez et discutez »`, r`« à l'aide d'exemples précis »`, r`« Le roman est un miroir que l'on promène le long d'un chemin »`, r`Le mot « affirmation » seul`], 2,
    r`L'information contient le thème et la thèse de l'auteur : c'est la citation. « Expliquez et discutez… à l'aide d'exemples précis » est la consigne : elle dit le travail à faire.`),
  q('tle_fr_diss_03', DISS, r`Dans quel ordre se suivent les quatre étapes de l'introduction d'une dissertation ?`,
    [r`Annonce du plan, problématique, annonce du sujet, perspective générale`, r`Perspective générale, annonce du sujet, problématique, annonce du plan`, r`Problématique, perspective générale, annonce du plan, annonce du sujet`, r`Annonce du sujet, annonce du plan, perspective générale, problématique`], 1,
    r`On part d'une généralité (perspective générale), on amène le sujet, on pose la problématique, puis on annonce le plan. Le tout en un seul paragraphe.`),
  q('tle_fr_diss_04', DISS, r`Laquelle de ces étapes N'APPARTIENT PAS à la conclusion d'une dissertation ?`,
    [r`Le bilan des grandes idées`, r`L'opinion personnelle`, r`L'ouverture`, r`L'annonce du plan`], 3,
    r`La conclusion compte trois étapes : bilan, opinion personnelle, ouverture. L'annonce du plan se fait à la fin de l'introduction.`),
  q('tle_fr_diss_05', DISS, r`Un élève écrit : « Les écrivains dénoncent la corruption. Exemple : Tribaliques d'Henri Lopes. » puis passe à l'idée suivante. Que manque-t-il à son paragraphe ?`,
    [r`Rien, le paragraphe est complet`, r`L'explication de l'idée, l'explication de l'exemple et une phrase conclusive`, r`Une deuxième citation de l'auteur du sujet`, r`L'annonce du plan`], 1,
    r`Schéma du paragraphe : idée directrice, explication de l'idée, exemple inséré ET expliqué, phrase conclusive qui annonce la suite. Citer un titre ne suffit pas : l'exemple doit prouver l'idée.`),
  q('tle_fr_diss_06', DISS, r`Vrai ou faux : pendant la recherche des idées, il faut déjà classer chaque idée dans la thèse ou dans l'antithèse.`,
    VF, 1,
    r`Faux : la recherche donne les idées pêle-mêle, en gardant en vue la thèse, la problématique et le champ de recherche. Le classement vient ensuite, avec l'élaboration du plan.`),
  q('tle_fr_diss_07', DISS, r`À quoi sert une transition entre deux grandes parties du développement ?`,
    [r`À donner son avis définitif`, r`À résumer brièvement ce qui précède et à annoncer ce qui suit`, r`À citer une nouvelle œuvre`, r`À reformuler le sujet`], 1,
    r`La transition fait le lien : un bref bilan de la partie achevée, puis l'annonce de la partie suivante (souvent sous forme de question).`),

  // ── Le commentaire composé ──
  q('tle_fr_comm_01', COMM, r`Libellé : « Faites un commentaire composé de ce poème. Vous montrerez d'abord la misère du poète, ensuite les étonnants pouvoirs de la poésie. » Quels sont les centres d'intérêt, dans l'ordre ?`,
    [r`1. Les pouvoirs de la poésie ; 2. la misère du poète`, r`1. La misère du poète ; 2. les étonnants pouvoirs de la poésie`, r`1. La vie de l'auteur ; 2. la forme du poème`, r`Un seul centre : le poème`], 1,
    r`Les centres d'intérêt se trouvent dans l'information du libellé, dans l'ordre donné par « d'abord » et « ensuite ».`),
  q('tle_fr_comm_02', COMM, r`Pour organiser un centre d'intérêt, quelles sont les trois colonnes du tableau de travail ?`,
    [r`Auteur, œuvre, date`, r`Indices textuels, procédés d'écriture, interprétations`, r`Thèse, antithèse, synthèse`, r`Introduction, développement, conclusion`], 1,
    r`On relève l'indice dans le texte, on nomme le procédé qui le porte, puis on donne son interprétation (l'effet produit, le sens).`),
  q('tle_fr_comm_03', COMM, r`Quelle erreur le correcteur sanctionne-t-il le plus dans un commentaire composé ?`,
    [r`Citer des indices entre guillemets`, r`Faire une étude linéaire ou séparer le fond de la forme`, r`Annoncer les centres dans l'introduction`, r`Faire une transition entre les centres`], 1,
    r`Le commentaire composé étudie des centres d'intérêt en liant toujours le sens (le fond) et les procédés (la forme). Expliquer le texte ligne après ligne, c'est une étude linéaire : à éviter.`),
  q('tle_fr_comm_04', COMM, r`Dans un poème, on relève successivement « autrefois », « mais » et « maintenant ». Que révèle ce relevé ?`,
    [r`Une rupture entre un passé et un présent différents`, r`Une simple énumération de lieux`, r`Le champ lexical de la nature`, r`Une hésitation du poète sur la date`], 0,
    r`« Autrefois » (passé), « mais » (conjonction de rupture), « maintenant » (présent) : le texte oppose un passé et un présent, par exemple un passé glorieux et un présent de déclin.`),
  q('tle_fr_comm_05', COMM, r`Quelles sont les trois étapes de la conclusion d'un commentaire composé ?`,
    [r`Généralité, présentation du texte, annonce des centres`, r`Bilan des centres, portée du texte, ouverture par un rapprochement`, r`Thèse, antithèse, opinion`, r`Indices, procédés, interprétations`], 1,
    r`La conclusion fait le bilan des centres étudiés, dit la portée du texte (ce qu'il exprime, sa richesse), puis ouvre sur un autre texte.`),
  q('tle_fr_comm_06', COMM, r`Vrai ou faux : on peut choisir ses centres d'intérêt à partir du seul titre du poème, sans tenir compte du libellé.`,
    VF, 1,
    r`Faux : les centres d'intérêt se cherchent dans l'information du libellé, jamais ailleurs. Sinon, le commentaire est hors libellé.`),

  // ── Le résumé de texte argumentatif ──
  q('tle_fr_res_01', RES, r`Un texte compte $640$ mots. On doit le résumer au quart, avec une marge de plus ou moins $10$ %. Entre combien de mots doit se situer le résumé ?`,
    [r`Entre $150$ et $170$ mots`, r`Entre $144$ et $176$ mots`, r`Entre $160$ et $200$ mots`, r`Exactement $160$ mots`], 1,
    r`Le quart : $640 \div 4 = 160$ mots. La marge : $10$ % de $160$, soit $16$ mots. Le résumé doit compter entre $160 - 16 = 144$ et $160 + 16 = 176$ mots.`),
  q('tle_fr_res_02', RES, r`Un texte compte $920$ mots. Au quart, avec une marge de plus ou moins $10$ %, le résumé doit compter :`,
    [r`entre $207$ et $253$ mots`, r`entre $220$ et $240$ mots`, r`entre $230$ et $276$ mots`, r`entre $92$ et $230$ mots`], 0,
    r`$920 \div 4 = 230$ mots ; $10$ % de $230 = 23$. Donc entre $230 - 23 = 207$ et $230 + 23 = 253$ mots.`),
  q('tle_fr_res_03', RES, r`Au moment de la sélection, quel élément faut-il GARDER ?`,
    [r`Les exemples illustratifs`, r`Les citations`, r`L'idée essentielle de chaque séquence argumentative`, r`Les répétitions qui insistent`], 2,
    r`On supprime exemples, digressions, commentaires, parenthèses, répétitions, citations et expansions. On garde les idées essentielles, reliées par des connecteurs logiques.`),
  q('tle_fr_res_04', RES, r`Vrai ou faux : le résumé se présente en plusieurs paragraphes, un pour chaque séquence du texte.`,
    VF, 1,
    r`Faux : le résumé se présente en un seul bloc, sans paragraphes, en respectant l'ordre des idées du texte.`),
  q('tle_fr_res_05', RES, r`L'auteur d'un texte écrit à la première personne du pluriel (« nous devons agir »). Dans le résumé, on écrit :`,
    [r`« L'auteur pense que nous devons agir »`, r`« Nous devons agir », en gardant le système énonciatif du texte`, r`« Ils doivent agir »`, r`« Je pense qu'il faut agir »`], 1,
    r`Le résumé respecte le système énonciatif : on garde les indices de personne du texte et on ne parle pas de l'auteur (« l'auteur dit que… » est à éviter).`),
  q('tle_fr_res_06', RES, r`Lequel de ces connecteurs exprime la CAUSE ?`,
    [r`« De plus »`, r`« Mais »`, r`« Parce que »`, r`« Or »`], 2,
    r`« Parce que » introduit une cause. « De plus » marque l'addition ; « mais » et « or » marquent l'opposition ou la rupture.`),
  q('tle_fr_res_07', RES, r`Laquelle de ces réponses formule une THÈSE, et non un simple thème ?`,
    [r`L'immigration clandestine.`, r`Réduire la pauvreté en Afrique est le moyen le plus efficace de lutter contre l'immigration clandestine.`, r`Les migrants africains et la mer.`, r`Le voyage vers l'Europe.`], 1,
    r`Le thème est un sujet en quelques mots. La thèse est une affirmation complète : le point de vue que l'auteur défend.`),
];

export default items;
