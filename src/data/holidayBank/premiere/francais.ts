import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const COMM = 'premiere_a1_francais_ee_l01_commentaire_compose';
const DISS = 'premiere_a1_francais_ee_l02_dissertation_litteraire';

const items: HolidayBankItem[] = [
  // ── Le commentaire composé ──
  q('1re_fr_comm_01', COMM, r`Libellé : « Faites un commentaire composé de ce poème. Vous étudierez d'abord les différents aspects du bonheur de l'enfance, puis les réalités de l'âge adulte. » Quelle est la CONSIGNE ?`,
    [r`« les réalités de l'âge adulte »`, r`« Faites un commentaire composé de ce poème »`, r`« les différents aspects du bonheur de l'enfance »`, r`« d'abord » et « puis »`], 1,
    r`La consigne dit le travail à faire : un commentaire composé. L'information, elle, donne les centres d'intérêt (le bonheur de l'enfance, puis les réalités de l'âge adulte).`),
  q('1re_fr_comm_02', COMM, r`Dans le tableau d'organisation d'un centre d'intérêt, quelles sont les quatre entrées, dans l'ordre ?`,
    [r`Sous-centre, indices relevés, analyse du procédé, interprétation`, r`Auteur, titre, date, genre`, r`Introduction, thèse, antithèse, conclusion`, r`Indices, conclusion, sous-centre, titre`], 0,
    r`Pour chaque sous-centre : on relève les indices, on analyse le procédé qui les porte, puis on donne l'interprétation (l'effet de sens).`),
  q('1re_fr_comm_03', COMM, r`Dans un texte, on relève : « Je suis seule, si seule, que les cadavres dans leur tombe me font envie. » Quel procédé rend l'intensité de la solitude ?`,
    [r`Une gradation ascendante`, r`Une litote`, r`Un euphémisme`, r`Une simple énumération de lieux`], 0,
    r`« Seule », puis « si seule », puis l'envie des morts : l'intensité monte, c'est une gradation ascendante, doublée d'une image forte. Elle traduit une solitude extrême.`),
  q('1re_fr_comm_04', COMM, r`Quelle règle de présentation s'applique au développement d'un commentaire composé ?`,
    [r`Mettre un titre numéroté à chaque centre`, r`Au moins deux paragraphes par centre, chacun avec un alinéa, sans titre ni numéro`, r`Tout rédiger en un seul paragraphe`, r`Présenter les centres sous forme de tableau`], 1,
    r`Le développement est rédigé : paragraphes avec alinéa, au moins deux par centre, sans titres ni numéros, et une transition entre les centres.`),
  q('1re_fr_comm_05', COMM, r`Vrai ou faux : dans la conclusion du commentaire, on peut analyser de nouveaux indices qu'on avait oubliés.`,
    VF, 1,
    r`Faux : la conclusion fait le bilan, donne un jugement personnel et ouvre par un rapprochement avec un autre texte. Pas de nouvelle analyse.`),
  q('1re_fr_comm_06', COMM, r`Quelle est la différence entre le THÈME d'un texte et ses centres d'intérêt ?`,
    [r`Il n'y a aucune différence`, r`Le thème est unique et global ; les centres sont les pistes ordonnées données par le libellé`, r`Le thème est donné par la consigne, les centres par le titre`, r`Les centres sont toujours plus nombreux que dix`], 1,
    r`Le thème dit de quoi parle tout le texte. Les centres d'intérêt (souvent deux ou trois) sont les pistes de travail que le libellé donne, dans l'ordre.`),

  // ── La dissertation littéraire ──
  q('1re_fr_diss_01', DISS, r`Sujet : « Toute littérature participe d'une civilisation, aucun livre ne sort tout fait des battements d'un cœur. » (Roger Caillois). Que désignent ici « les battements d'un cœur » ?`,
    [r`Le fonctionnement du cœur en médecine`, r`Par image, le sentiment, l'émotion et l'imagination de l'écrivain`, r`La vitesse d'écriture`, r`Le prix du livre`], 1,
    r`C'est une métonymie : le cœur pour la part sensible de l'écrivain. Mal expliquer ce mot-clé conduirait à un contresens.`),
  q('1re_fr_diss_02', DISS, r`Un élève écrit dans le même paragraphe deux idées directrices différentes. Que dit la règle ?`,
    [r`C'est permis si le paragraphe est long`, r`Il faut changer de paragraphe dès qu'on change d'idée directrice`, r`Il faut les mettre dans l'introduction`, r`Il faut supprimer les exemples`], 1,
    r`Un paragraphe, une idée directrice. Dès qu'on passe à une autre idée, on change de paragraphe.`),
  q('1re_fr_diss_03', DISS, r`Un paragraphe commence par des exemples, puis en tire des arguments, et se termine par l'idée directrice. Quel est son mode de raisonnement ?`,
    [r`Déductif`, r`Inductif`, r`Par analogie`, r`Concessif`], 1,
    r`Inductif : des exemples vers l'idée. Déductif : de l'idée directrice vers les arguments et les exemples.`),
  q('1re_fr_diss_04', DISS, r`Que faut-il faire dans la conclusion d'une dissertation ?`,
    [r`Dire qu'on ne peut pas conclure`, r`Faire le bilan, puis prendre clairement position ; l'ouverture est facultative`, r`Refuser de choisir entre les thèses`, r`Recopier l'introduction`], 1,
    r`Le but de l'argumentation est de convaincre : il faut faire un choix. Bilan des analyses, prise de position assumée, ouverture facultative.`),
  q('1re_fr_diss_05', DISS, r`Dans un plan détaillé, que faut-il indiquer en plus du titre de l'œuvre et de son auteur ?`,
    [r`Le nombre de pages du livre`, r`L'élément précis du texte qui illustre l'idée (un épisode, un personnage)`, r`La date de naissance de l'auteur`, r`Rien de plus`], 1,
    r`Citer « Rebelle » ne suffit pas : il faut préciser l'élément qui illustre l'idée, par exemple la fuite de Malimouna dans la nuit de noces.`),
  q('1re_fr_diss_06', DISS, r`Vrai ou faux : dans l'introduction, l'annonce du plan peut déjà donner la réponse finale à la problématique.`,
    VF, 1,
    r`Faux : l'annonce du plan indique les orientations des grandes parties sans anticiper sur l'aboutissement de l'argumentation. La réponse vient en conclusion.`),
];

export default items;
