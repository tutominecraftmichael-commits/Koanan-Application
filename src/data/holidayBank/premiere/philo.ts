import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const LECT = 'premiere_philo_methodologie_l01_lecture_texte';
const INTRO = 'premiere_philo_methodologie_l02_introduction_commentaire';

const items: HolidayBankItem[] = [
  // ── La méthode de lecture de texte ──
  q('1re_philo_lect_01', LECT, r`Quel est l'ordre des quatre étapes de la méthode de lecture de texte ?`,
    [r`Critique, problématique, explication littérale, explication méthodique`, r`Explication littérale, problématique, explication méthodique, critique`, r`Problématique, critique, explication littérale, explication méthodique`, r`Explication méthodique, explication littérale, critique, problématique`], 1,
    r`On ne critique pas un texte qu'on n'a pas expliqué : explication littérale, problématique, explication méthodique, puis critique.`),
  q('1re_philo_lect_02', LECT, r`Quelle est la différence entre un mot DIFFICILE et un mot ESSENTIEL ?`,
    [r`Ce sont des synonymes`, r`Difficile : il demande un effort de compréhension ; essentiel : il est indispensable pour comprendre le texte`, r`Difficile : il est long ; essentiel : il est court`, r`Essentiel : il est rare ; difficile : il est fréquent`], 1,
    r`Les deux notions sont distinctes. Dans les deux cas, on définit le mot selon le contexte du texte.`),
  q('1re_philo_lect_03', LECT, r`Dans un texte, on lit : « Tu veux être philosophe ? DONC prends soin de ton corps. » Quelle est la fonction de « donc » ?`,
    [r`La cause`, r`La conséquence`, r`L'opposition`, r`La comparaison`], 1,
    r`« Donc » introduit une conséquence. « Car » justifie (cause), « comme » compare, « mais » oppose.`),
  q('1re_philo_lect_04', LECT, r`Quelle est la différence entre l'INTENTION et l'ENJEU d'un texte ?`,
    [r`L'intention est l'objectif immédiat de l'auteur ; l'enjeu est son objectif lointain, la valeur du texte`, r`Ce sont deux mots pour la même chose`, r`L'intention est la conclusion ; l'enjeu est l'introduction`, r`L'enjeu est la question à laquelle l'auteur répond`], 0,
    r`Chez Épictète, améliorer le statut social du philosophe est l'intention (immédiate) ; la valeur de la philosophie est l'enjeu (lointain).`),
  q('1re_philo_lect_05', LECT, r`« Le philosophe et son disciple doivent-ils négliger leur tenue ? » Dans la grille de lecture, cette phrase est :`,
    [r`le thème`, r`le problème`, r`la thèse`, r`l'antithèse`], 1,
    r`Le problème est la question à laquelle l'auteur répond. Le thème serait « la tenue du philosophe » ; la thèse, la réponse de l'auteur.`),
  q('1re_philo_lect_06', LECT, r`Vrai ou faux : confronter la position de l'auteur à celle d'autres philosophes relève de la critique interne.`,
    VF, 1,
    r`Faux : c'est la critique externe. La critique interne examine le texte en lui-même : sa cohérence et l'accord entre l'argumentation et l'intention de l'auteur.`),

  // ── L'introduction du commentaire ──
  q('1re_philo_intro_01', INTRO, r`Quels sont les éléments constitutifs de l'introduction du commentaire de texte philosophique ?`,
    [r`Le thème, le problème, la thèse et, éventuellement, la structure logique`, r`L'intention, l'enjeu et l'antithèse`, r`La critique interne et la critique externe`, r`L'opinion personnelle et l'ouverture`], 0,
    r`Tous les items de la problématique n'entrent pas dans l'introduction : l'intention, l'enjeu et l'antithèse n'y figurent pas.`),
  q('1re_philo_intro_02', INTRO, r`Vrai ou faux : dans l'introduction, l'élève doit donner son opinion personnelle sur la thèse de l'auteur.`,
    VF, 1,
    r`Faux : l'introduction présente le texte, elle ne le juge pas. La prise de position personnelle appartient à la conclusion.`),
  q('1re_philo_intro_03', INTRO, r`L'ordre thème, problème, thèse, structure logique est-il obligatoire dans l'introduction ?`,
    [r`Oui, il est strictement imposé`, r`Non, il n'est pas rigide, mais l'agencement doit rester cohérent`, r`Non, on peut omettre le thème et la thèse`, r`Oui, et il faut commencer par la structure logique`], 1,
    r`L'ordre n'est pas rigide, mais les éléments doivent s'enchaîner de façon cohérente. On peut aussi les faire précéder d'une généralité.`),
  q('1re_philo_intro_04', INTRO, r`Quelle phrase peut ouvrir correctement l'introduction d'un commentaire du texte d'Épictète extrait de « Maximes et Pensées » ?`,
    [r`« Je pense qu'Épictète a tort. »`, r`« Ce texte d'Épictète, extrait de Maximes et Pensées, parle de la tenue du philosophe et de son disciple. »`, r`« En conclusion, Épictète a raison. »`, r`« Premièrement, la critique externe. »`], 1,
    r`Elle présente le texte (auteur, œuvre) et annonce immédiatement le thème, sans jugement personnel.`),
];

export default items;
