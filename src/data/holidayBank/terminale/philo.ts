import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const DISS = 'terminale_philo_methodologie_l01_dissertation';
const COMM = 'terminale_philo_methodologie_l02_commentaire_texte';

const items: HolidayBankItem[] = [
  // ── La dissertation philosophique ──
  q('tle_philo_diss_01', DISS, r`Sujet : « Doit-on condamner le progrès technique ? » Quelle reformulation est un CONTRESENS ?`,
    [r`Faut-il blâmer les avancées réalisées par la technique ?`, r`Faut-il admirer les avancées réalisées par la technique ?`, r`Doit-on désapprouver les progrès de la technique ?`, r`Faut-il rejeter les avancées techniques ?`], 1,
    r`« Condamner » signifie blâmer, rejeter, désapprouver. Le remplacer par « admirer » inverse le sens du sujet : c'est un contresens.`),
  q('tle_philo_diss_02', DISS, r`Quelle erreur faut-il éviter dans l'introduction d'une dissertation philosophique ?`,
    [r`Partir d'un constat général (amorce)`, r`Poser le problème sous forme de question`, r`Donner dès l'introduction sa réponse définitive au problème`, r`Annoncer les aspects du problème`], 2,
    r`L'introduction pose le problème, elle n'y répond pas. La réponse vient dans la conclusion.`),
  q('tle_philo_diss_03', DISS, r`Sujet : « Doit-on condamner le progrès technique ? » Lequel de ces énoncés est le PROBLÈME, et non le thème ?`,
    [r`La technique`, r`Le progrès des machines`, r`La technique est-elle nuisible à l'homme ?`, r`Les inventions modernes`], 2,
    r`Le thème dit de quoi on parle (la technique). Le problème est une question qui fait débat, née d'un paradoxe : la technique développe le monde, mais elle menace aussi l'humanité.`),
  q('tle_philo_diss_04', DISS, r`À qui doit-on la formule « L'homme est un loup pour l'homme » ?`,
    [r`Hobbes`, r`Sartre`, r`Garaudy`, r`Rousseau`], 0,
    r`Hobbes montre que la vie avec autrui peut être dangereuse. Sartre a écrit « L'enfer, c'est les autres » (Huis clos) ; Garaudy, « L'enfer, c'est l'absence des autres ».`),
  q('tle_philo_diss_05', DISS, r`Au brouillon, après l'étude parcellaire et la reformulation du sujet, quelle est l'étape suivante ?`,
    [r`La rédaction de la conclusion`, r`La recherche des citations`, r`La formulation du problème`, r`Le plan détaillé`], 2,
    r`Ordre : 1. étude parcellaire ; 2. reformulation ; 3. problème ; 4. aspects du problème ; 5. plan ; 6. arguments par axe ; 7. références et citations.`),
  q('tle_philo_diss_06', DISS, r`Comment faut-il utiliser une citation dans le développement ?`,
    [r`La mettre seule, sans commentaire, pour faire savant`, r`Énoncer d'abord l'argument, puis citer l'auteur, puis expliquer le lien`, r`En aligner le plus possible`, r`La placer uniquement dans la conclusion`], 1,
    r`Une citation seule ne prouve rien : elle appuie un argument. Mieux vaut deux références bien comprises que dix citations mal utilisées.`),
  q('tle_philo_diss_07', DISS, r`Vrai ou faux : la conclusion de la dissertation doit apporter une réponse claire au problème posé dans l'introduction.`,
    VF, 0,
    r`Vrai : la conclusion fait le bilan de la réflexion, répond clairement au problème, et peut s'ouvrir sur une nouvelle question.`),

  // ── Le commentaire de texte philosophique ──
  q('tle_philo_comm_01', COMM, r`« Rejeter l'opinion qui fait de la philosophie un savoir achevé. » Dans un commentaire, cette phrase formule :`,
    [r`le thème du texte`, r`la thèse de l'auteur`, r`l'intention de l'auteur`, r`l'enjeu du texte`], 2,
    r`L'intention dit ce que l'auteur cherche à FAIRE ; elle commence souvent par un verbe (montrer, rejeter, démontrer). La thèse, elle, est ce que l'auteur affirme.`),
  q('tle_philo_comm_02', COMM, r`Dans l'intérêt philosophique, que juge la critique INTERNE ?`,
    [r`La position de l'auteur, en la comparant à d'autres auteurs`, r`La forme : la cohérence de l'argumentation et l'accord entre démarche et intention`, r`La biographie de l'auteur`, r`L'opinion personnelle de l'élève seulement`], 1,
    r`Critique interne : la forme (cohérence, forces et faiblesses des arguments). Critique externe : le fond, la thèse, qu'on justifie puis qu'on dépasse avec d'autres auteurs.`),
  q('tle_philo_comm_03', COMM, r`Un élève répète le texte avec d'autres mots, sans l'expliquer. Quelle erreur commet-il ?`,
    [r`Un contresens`, r`Un non-sens`, r`Une paraphrase`, r`Une critique externe`], 2,
    r`Paraphrase : répéter sans expliquer. Contresens : comprendre l'inverse de l'auteur. Non-sens : écrire une explication qui n'a pas de sens.`),
  q('tle_philo_comm_04', COMM, r`Lequel de ces éléments N'APPARTIENT PAS à l'introduction d'un commentaire de texte philosophique ?`,
    [r`Le thème`, r`Le problème`, r`La thèse`, r`La critique externe`], 3,
    r`L'introduction présente le thème, le problème et la thèse (la structure logique peut s'y ajouter). La critique externe fait partie de l'intérêt philosophique, dans le développement.`),
  q('tle_philo_comm_05', COMM, r`Comment appelle-t-on « ce qu'il y a à gagner ou à perdre dans la résolution du problème » ?`,
    [r`L'enjeu`, r`L'intention`, r`La démarche argumentative`, r`La structure logique`], 0,
    r`L'enjeu est ce qui est en jeu : par exemple la connaissance, ou le bonheur, selon le texte étudié.`),
  q('tle_philo_comm_06', COMM, r`À qui doit-on la formule « On n'apprend pas la philosophie, on apprend à philosopher » ?`,
    [r`Hegel`, r`Kant`, r`Descartes`, r`Hume`], 1,
    r`Kant voit la philosophie comme une activité de réflexion. Hegel, au contraire, défend la philosophie comme système.`),
  q('tle_philo_comm_07', COMM, r`Vrai ou faux : dans la critique externe, on commence par dépasser la thèse de l'auteur, puis on la justifie.`,
    VF, 1,
    r`Faux : on JUSTIFIE d'abord la thèse en s'appuyant sur d'autres auteurs, puis on la DÉPASSE à l'aide de positions différentes.`),
];

export default items;
