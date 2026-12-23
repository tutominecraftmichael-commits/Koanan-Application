import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, maquette, relation } from './_figures';

const C5 = 'lmd_srit_l2_tef_ch5';
const C6 = 'lmd_srit_l2_tef_ch6';
const SOURCE = 'SRIT L2 — Techniques d’expression française';

const FIG = {
  cv: maquette(
    'La structure d’un CV',
    'Une page, des rubriques nettes, du plus récent au plus ancien.',
    {
      hauteur: 345,
      zones: [
        { x: 10, y: 10, w: 280, lignes: ['Prénom NOM — Développeur web junior', 'téléphone · e-mail · ville · portfolio'], color: 'blue', align: 'middle' },
        { x: 10, y: 56, w: 280, lignes: ['Profil', '2 ou 3 lignes : qui je suis, ce que je cherche'], color: 'violet' },
        { x: 10, y: 102, w: 280, lignes: ['Formation (du plus récent au plus ancien)', '2025-2026 : Licence 2 réseaux et informatique', '2023 : baccalauréat scientifique'], color: 'green' },
        { x: 10, y: 161, w: 280, lignes: ['Expérience et stages', '2025 : stage de 2 mois en développement web', 'missions, outils, résultats'], color: 'orange' },
        { x: 10, y: 220, w: 136, lignes: ['Compétences', 'Python, C, SQL', 'réseaux, Linux', 'bureautique'], color: 'blue' },
        { x: 154, y: 220, w: 136, lignes: ['Langues', 'français : courant', 'anglais : intermédiaire'], color: 'violet' },
        { x: 10, y: 292, w: 280, lignes: ['Centres d’intérêt', 'club informatique, robotique, bénévolat'], color: 'slate' },
      ],
    },
  ),
  lettreMotivation: maquette(
    'La lettre de motivation',
    'Coordonnées, objet, puis les quatre parties de la lettre.',
    {
      hauteur: 425,
      zones: [
        { x: 10, y: 10, w: 130, lignes: ['Expéditeur', 'Prénom NOM', 'adresse, téléphone', 'e-mail'], color: 'blue' },
        { x: 160, y: 60, w: 130, lignes: ['Destinataire', 'Madame la Directrice', 'des ressources humaines', 'Société …, adresse'], color: 'violet' },
        { x: 160, y: 130, w: 130, lignes: ['…, le 10 mars 2026'], color: 'slate' },
        { x: 10, y: 162, w: 280, lignes: ['Objet : candidature à un stage de développeur'], color: 'orange' },
        { x: 10, y: 193, w: 280, lignes: ['Madame la Directrice,'], color: 'slate' },
        { x: 10, y: 224, w: 280, lignes: ['1. Introduction', 'l’accroche : annonce, entreprise, recommandation'], color: 'green' },
        { x: 10, y: 266, w: 280, lignes: ['2. Corps', 'formation, stages, compétences → mon apport'], color: 'green' },
        { x: 10, y: 308, w: 280, lignes: ['3. Conclusion', 'maintenir le contact, demander un entretien'], color: 'green' },
        { x: 10, y: 350, w: 280, lignes: ['4. Formule de politesse (une seule phrase)', 'Je vous prie d’agréer, Madame la Directrice, …'], color: 'green' },
        { x: 180, y: 392, w: 110, lignes: ['Signature'], color: 'blue', align: 'middle' },
      ],
    },
  ),
  introLettre: chaines(
    'Commencer une lettre spontanée',
    'Quatre stratégies pour capter l’attention d’un recruteur qui n’a rien demandé.',
    ['Stratégie', 'Exemple de début'],
    [
      ['présenter directement\nl’objet', '« Développeur dans une\njeune entreprise, je… »'],
      ['montrer qu’on connaît\nl’entreprise', '« Votre application de\nconsultation en ligne… »'],
      ['se faire recommander', '« Mon maître de stage\nm’a informé que… »'],
      ['mettre en avant une\nréussite', '« Lauréat d’un concours\nde développeurs, je… »'],
    ],
    ['violet', 'green'],
  ),
  spontaneeAnnonce: relation(
    'Lettre spontanée ou réponse à une annonce',
    'L’introduction et le corps changent ; la conclusion et la formule de politesse restent les mêmes.',
    ['Partie', 'Lettre spontanée', 'Réponse à une annonce'],
    [
      ['Introduction', 'difficile : donner envie (objet direct, connaissance de l’entreprise, recommandation, réussite)', 'facile : citer l’annonce (date, support, poste)'],
      ['Corps', 'présenter toute la formation et l’expérience utiles, puis l’apport pour l’entreprise', 'choisir ce qui répond au profil demandé, puis l’apport pour l’entreprise'],
      ['Conclusion', 'maintenir le contact, demander un entretien', 'identique'],
      ['Formule de politesse', 'une phrase détachée', 'identique'],
    ],
  ),
  principes: chaines(
    'Les principes de la rédaction administrative',
    'Quatre qualités et les défauts qui leur correspondent.',
    ['Qualité', 'Défaut à éviter'],
    [
      ['clarté : mots précis,\nphrases courtes', 'ambiguïté, équivoque,\nstyle littéraire chargé'],
      ['concision : aller\nà l’essentiel', 'prolixité, répétitions,\nlourdeur'],
      ['impersonnalité :\nstyle neutre', 'emphase, marques\nd’humeur'],
      ['politesse codifiée', 'familiarité, formules\nmal adaptées'],
    ],
    ['green', 'orange'],
  ),
  structureEcrit: chaines(
    'La structure d’un écrit administratif',
    'Quatre éléments, toujours dans le même ordre.',
    ['Élément', 'Contenu'],
    [
      ['en-tête', 'autorité, service,\nréférence, lieu, date'],
      ['objet', 'le contenu en\nune ligne'],
      ['développement', 'faits, décisions,\njustifications'],
      ['formule de politesse', 'adaptée au\ndestinataire'],
    ],
    ['blue', 'slate'],
  ),
  responsabilite: relation(
    'Le principe de responsabilité : pas de « on »',
    'Le signataire s’engage : « je » pour sa responsabilité, « nous » pour une décision collective ou institutionnelle.',
    ['Ne pas écrire', 'Écrire'],
    [
      ['On n’a pas pu…', 'Je n’ai pas pu… / Nous n’avons pas pu…'],
      ['On vous informe que…', 'Je vous informe que… / Nous vous informons que…'],
      ['On demande…', 'Je demande… / Nous demandons…'],
      ['On espère que…', 'J’espère que… / Nous espérons que…'],
    ],
  ),
  lettreAdmin: maquette(
    'La lettre administrative',
    'En-tête, références, destinataire, objet, corps, formule de politesse, signature.',
    {
      hauteur: 406,
      zones: [
        { x: 10, y: 10, w: 140, lignes: ['En-tête', 'MINISTÈRE DE …', 'DIRECTION DE …', 'N° 245/DA/2026'], color: 'blue' },
        { x: 170, y: 10, w: 120, lignes: ['Lieu et date', '…, le 4 mars 2026'], color: 'slate' },
        { x: 150, y: 84, w: 140, lignes: ['Destinataire', 'À Monsieur le Directeur', 'de …', '(adresse)'], color: 'violet' },
        { x: 10, y: 156, w: 280, lignes: ['Objet', 'Demande de mise à disposition d’une salle'], color: 'orange' },
        { x: 10, y: 200, w: 280, lignes: ['Formule d’appel : « Monsieur le Directeur, »'], color: 'slate' },
        { x: 10, y: 231, w: 280, lignes: ['Corps', 'introduction : le contexte', 'développement : faits, explications', 'conclusion : demande ou décision claire'], color: 'green' },
        { x: 10, y: 301, w: 280, lignes: ['Formule de politesse', 'Veuillez agréer, Monsieur le Directeur, …'], color: 'green' },
        { x: 170, y: 347, w: 120, lignes: ['Signature', 'Nom, prénoms', 'Fonction'], color: 'blue' },
      ],
    },
  ),
  noteService: maquette(
    'La note de service',
    'Un document interne, court et direct : pas de formule de politesse.',
    {
      hauteur: 270,
      zones: [
        { x: 10, y: 10, w: 150, lignes: ['MINISTÈRE DE …', 'DIRECTION DE …'], color: 'blue' },
        { x: 40, y: 56, w: 220, lignes: ['NOTE DE SERVICE N° 035/2026'], color: 'orange', align: 'middle' },
        { x: 10, y: 89, w: 280, lignes: ['Objet : respect des heures de travail'], color: 'orange' },
        { x: 10, y: 120, w: 280, lignes: ['Développement', 'le contexte, la consigne ou la décision,', 'les modalités d’application'], color: 'green' },
        { x: 10, y: 177, w: 280, lignes: ['Aucune formule de politesse'], color: 'red' },
        { x: 150, y: 210, w: 140, lignes: ['Fait à …, le 12 avril 2026', 'Signature', 'Nom, prénoms, fonction'], color: 'blue' },
      ],
    },
  ),
  typesDocs: relation(
    'Quatre écrits administratifs à ne pas confondre',
    'Le destinataire et le but décident du document.',
    ['Document', 'Destinataires', 'But', 'Particularité'],
    [
      ['Note de service', 'personnel interne', 'donner une consigne, une règle', 'ordonne ; pas de formule de politesse'],
      ['Note d’information', 'personnel, service, agents', 'informer d’un fait, d’un événement', 'ne donne aucun ordre'],
      ['Communiqué', 'large public : usagers, partenaires, médias', 'annoncer officiellement', 'public, bref, affiché ou diffusé'],
      ['Compte rendu', 'hiérarchie, commission', 'rapporter fidèlement des faits', 'objectif, sans avis personnel'],
    ],
  ),
};

export const TEF_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_tef',
  gradeLevel: 'lmd_srit_l2',
  order: 5,
  title: 'Chapitre 5 — Le CV et la lettre de motivation',
  summary:
    'Rédiger un CV clair et honnête, puis une lettre de motivation en quatre parties (introduction, corps, conclusion, formule de politesse), en distinguant la lettre spontanée de la réponse à une annonce.',
  contentVersion: 2,
  source: `${SOURCE}, partie III, chapitre 1`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'Le curriculum vitae (CV)',
      summary: 'Définir le CV, connaître ses rubriques (coordonnées, profil, formation, expérience, compétences, langues, centres d’intérêt) et les règles d’un CV efficace.',
      conceptExplanation:
        "Le **curriculum vitae** (CV) est la **carte d’identité professionnelle** du candidat. Il présente, pour une offre d’emploi ou de stage, son **état civil** et ses **coordonnées**, son **parcours scolaire et universitaire**, ses **diplômes** et son **expérience professionnelle**.\n\n" +
        "**Les rubriques d’un CV**\n" +
        "• l’**en-tête** : prénom, nom, téléphone, e-mail professionnel, ville, éventuellement un lien vers un portfolio ou un dépôt de code ; souvent un **titre** (« Développeur web junior ») ;\n" +
        "• le **profil** (ou accroche) : deux ou trois lignes sur qui l’on est et ce que l’on cherche ;\n" +
        "• la **formation** : diplômes et années d’études, **du plus récent au plus ancien** (ordre **antichronologique**) ;\n" +
        "• l’**expérience** : stages, emplois, projets, avec les **missions**, les **outils** utilisés et les **résultats** ;\n" +
        "• les **compétences** : techniques (langages, réseaux, systèmes, bureautique) et comportementales (travail en équipe, rigueur) ;\n" +
        "• les **langues**, avec le niveau (courant, intermédiaire, notions) ;\n" +
        "• les **centres d’intérêt**, s’ils apportent quelque chose (club, bénévolat, robotique).\n\n" +
        "**Les règles d’un bon CV** : tenir sur **une page** pour un étudiant ; rester **lisible** (titres nets, police sobre, aérée) ; être **honnête** (aucun diplôme ni stage inventé : tout peut être vérifié en entretien) ; **zéro faute** d’orthographe ; une adresse électronique **sérieuse** ; l’**adapter** à chaque poste en mettant en avant ce qui correspond à l’offre.",
      keyRule:
        'CV = carte d’identité professionnelle : en-tête (coordonnées, titre), profil, formation et expérience du plus récent au plus ancien, compétences, langues, centres d’intérêt. Une page, lisible, honnête, sans faute, adapté au poste.',
      workedExample: {
        title: 'Corriger le CV d’un étudiant',
        statement:
          'Le CV de Koffi, étudiant en Licence 2 d’informatique, tient sur trois pages ; sa formation commence par son certificat d’études primaires ; son adresse électronique est « kofi_le_boss@… » ; il a ajouté un stage qu’il n’a jamais fait. Proposer les corrections.',
        methodSteps: [
          'Réduire à une page : garder ce qui intéresse le recruteur.',
          'Formation du plus récent au plus ancien : la Licence en tête ; inutile de remonter au primaire, le baccalauréat suffit.',
          'Créer une adresse sérieuse, du type prénom.nom@….',
          'Supprimer le faux stage : un mensonge découvert en entretien élimine le candidat. Mettre plutôt en avant un vrai projet personnel ou de groupe.',
        ],
        conclusion: 'Un CV court, ordonné et vrai inspire confiance.',
        visualSchema: FIG.cv,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'CV',
          stepTitle: 'La carte d’identité professionnelle',
          paragraphText:
            '• Coordonnées, formation, diplômes, expérience.\n' +
            '• Pour une offre d’emploi ou de stage.\n' +
            '• Accompagné d’une lettre de motivation.',
          visualSchema: FIG.cv,
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p1_q1',
            'Quel document présente de façon synthétique les coordonnées, la formation, les diplômes et l’expérience d’un candidat ?',
            ['Le curriculum vitae', 'La note de service', 'Le compte rendu', 'Le communiqué'],
            0,
            'Le CV est la carte d’identité professionnelle du candidat.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Ordre',
          stepTitle: 'Du plus récent au plus ancien',
          paragraphText:
            '• Formation et expérience en ordre **antichronologique**.\n' +
            '• Le recruteur voit d’abord le niveau actuel.\n' +
            '• Inutile de remonter à l’école primaire.',
          exercise: trou(
            'lmd_srit_l2_tef_ch5_p1_q2',
            'Dans un CV, on présente la formation et l’expérience du plus récent au plus ancien : c’est l’ordre ___.',
            ['antichronologique', 'alphabétique', 'aléatoire', 'géographique'],
            0,
            'L’ordre antichronologique met en premier ce qui compte le plus : le dernier diplôme, la dernière expérience.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Rubriques',
          stepTitle: 'Ce que contient un CV',
          paragraphText:
            '• En-tête et profil.\n' +
            '• Formation, expérience, compétences.\n' +
            '• Langues, centres d’intérêt utiles.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p1_q3',
            'Dans quelle rubrique du CV un étudiant en informatique indique-t-il qu’il maîtrise Python, SQL et l’administration de Linux ?',
            ['Compétences', 'Centres d’intérêt', 'Profil', 'Langues'],
            0,
            'Les langages et les outils maîtrisés sont des compétences techniques.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Adapter',
          stepTitle: 'Un CV pour chaque offre',
          paragraphText:
            '• Lire l’offre et repérer les compétences demandées.\n' +
            '• Mettre en avant les expériences qui y répondent.\n' +
            '• Garder une page, lisible et aérée.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p1_q4',
            'Une offre de stage demande « des bases en réseaux et en sécurité ». Comment un étudiant doit-il adapter son CV ?',
            [
              'Mettre en avant ses cours, projets ou stages en réseaux et en sécurité',
              'Envoyer exactement le même CV à toutes les entreprises',
              'Ajouter des compétences qu’il ne possède pas',
              'Allonger le CV à quatre pages',
            ],
            0,
            'On met en avant ce qui correspond au profil recherché, sans rien inventer.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Honnêteté',
          stepTitle: 'Ne jamais inventer',
          paragraphText:
            '• Un diplôme ou un stage inventé se découvre en entretien.\n' +
            '• Le candidat est alors éliminé.\n' +
            '• Mieux vaut valoriser un vrai projet.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch5_p1_q5',
            'Pour se démarquer, un étudiant peut ajouter à son CV un stage qu’il n’a pas fait, car le recruteur ne vérifie jamais.',
            false,
            'Le recruteur pose des questions précises en entretien et peut vérifier : le mensonge fait perdre toute crédibilité.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Sérieux',
          stepTitle: 'Les détails qui comptent',
          paragraphText:
            '• Adresse électronique sérieuse : prénom.nom@….\n' +
            '• Zéro faute d’orthographe.\n' +
            '• Une mise en page sobre.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p1_q6',
            'Laquelle de ces adresses électroniques convient le mieux sur un CV ?',
            ['awa.kone@…', 'awa_la_star_2000@…', 'princesse.du.code@…', 'mdr.lol@…'],
            0,
            'Une adresse construite sur le prénom et le nom fait sérieux ; les surnoms donnent une mauvaise image.',
          ),
        },
        relierStep(
          7,
          'les rubriques du CV',
          'Associe chaque information à sa rubrique.',
          relier(
            'lmd_srit_l2_tef_ch5_p1_q7',
            'Relie chaque information à sa rubrique du CV.',
            [
              ['Licence 2 en informatique', 'formation'],
              ['Stage de deux mois en développement', 'expérience'],
              ['Anglais : intermédiaire', 'langues'],
              ['Club de robotique', 'centres d’intérêt'],
            ],
            'Des rubriques nettes permettent au recruteur de trouver l’information en quelques secondes.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'La lettre de motivation : ses formes et son introduction',
      summary: 'Connaître les quatre parties de la lettre de motivation, distinguer lettre spontanée et réponse à une annonce, et choisir une stratégie d’introduction.',
      conceptExplanation:
        "La **lettre de motivation** est une **demande** qui **accompagne le CV**. Par un **discours argumentatif**, le candidat cherche à **capter l’attention** du recruteur pour **obtenir un entretien**.\n\n" +
        "Elle comporte **quatre parties** : l’**introduction**, le **corps** de la lettre, la **conclusion** et la **formule de politesse**. Elle commence par les coordonnées de l’expéditeur et du destinataire, le lieu et la date, l’**objet** et la formule d’appel (« Madame la Directrice, »).\n\n" +
        "Elle existe sous **deux formes** :\n" +
        "• la **réponse à une annonce** : l’entreprise a publié une offre ; l’introduction est **facile**, on cite l’annonce. Exemple : « Vivement intéressé par votre annonce parue le jeudi 15 janvier sur votre site, je souhaite vous proposer ma candidature au poste de… » ;\n" +
        "• la **lettre spontanée** : l’entreprise n’a **rien publié** ; elle ne sait pas qu’elle a besoin du candidat. L’introduction est **plus difficile** : il faut lui **donner envie** de recruter.\n\n" +
        "**Quatre stratégies pour introduire une lettre spontanée**\n" +
        "• **présenter directement l’objet** : « Concepteur d’applications dans une jeune entreprise, je cherche un poste plus proche de mes aspirations : seriez-vous intéressé par mes services ? » ;\n" +
        "• **montrer sa connaissance de l’entreprise** : « Votre application de consultation médicale en ligne a transformé l’accès aux soins ; ce défi m’a séduit… » ;\n" +
        "• **se faire recommander** : « Mon maître de stage m’a informé de votre projet de recruter de nouveaux développeurs… » ;\n" +
        "• **mettre en avant une compétence ou une réussite** : « Lauréat il y a trois mois d’un concours de jeunes développeurs pour une application d’alerte en cas d’agression, je… ».",
      keyRule:
        'Lettre de motivation : accompagne le CV, argumente pour obtenir un entretien ; quatre parties (introduction, corps, conclusion, formule de politesse). Réponse à une annonce : introduction facile (citer l’annonce). Lettre spontanée : introduction difficile ; objet direct, connaissance de l’entreprise, recommandation ou réussite.',
      workedExample: {
        title: 'Introduire deux lettres',
        statement:
          'Aïcha, étudiante en réseaux, veut écrire (1) à une entreprise de télécommunications qui a publié le 2 mars sur son site une offre de stage en administration réseau ; (2) à une jeune entreprise de cybersécurité qui ne recrute pas officiellement, mais dont elle admire l’outil de détection d’intrusions. Rédiger une introduction pour chaque lettre.',
        methodSteps: [
          '(1) Réponse à une annonce : citer l’offre. « Vivement intéressée par votre offre de stage en administration réseau, publiée le 2 mars sur votre site, je vous propose ma candidature. »',
          '(2) Lettre spontanée : choisir une stratégie, ici montrer sa connaissance de l’entreprise.',
          '« Votre outil de détection d’intrusions protège déjà de nombreuses petites entreprises ; passionnée de sécurité des réseaux, je souhaiterais mettre mes compétences au service de ce projet. »',
        ],
        conclusion: 'L’annonce fournit l’accroche ; sans annonce, il faut la construire.',
        visualSchema: FIG.lettreMotivation,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Lettre de motivation',
          stepTitle: 'Convaincre pour obtenir un entretien',
          paragraphText:
            '• Elle accompagne le CV.\n' +
            '• Un discours argumentatif.\n' +
            '• Quatre parties : introduction, corps, conclusion, formule de politesse.',
          visualSchema: FIG.lettreMotivation,
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p2_q1',
            'Quel est le but principal d’une lettre de motivation ?',
            [
              'Capter l’attention du recruteur pour obtenir un entretien',
              'Remplacer le CV',
              'Raconter toute sa vie depuis l’enfance',
              'Informer le personnel d’une réunion',
            ],
            0,
            'La lettre argumente pour donner envie de rencontrer le candidat ; elle complète le CV.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Deux formes',
          stepTitle: 'Spontanée ou en réponse à une annonce',
          paragraphText:
            '• Annonce publiée → on y répond.\n' +
            '• Aucune annonce → lettre **spontanée**.\n' +
            '• L’introduction de la lettre spontanée est la plus difficile.',
          visualSchema: FIG.spontaneeAnnonce,
          exercise: trou(
            'lmd_srit_l2_tef_ch5_p2_q2',
            'Une lettre de motivation envoyée à une entreprise qui n’a publié aucune offre d’emploi est une lettre ___.',
            ['spontanée', 'circulaire', 'descendante', 'de réclamation'],
            0,
            'Sans annonce, le candidat prend l’initiative : c’est une candidature spontanée.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Accroche',
          stepTitle: 'Quatre stratégies d’introduction',
          paragraphText:
            '• Présenter directement l’objet.\n' +
            '• Montrer qu’on connaît l’entreprise.\n' +
            '• Se faire recommander, ou mettre en avant une réussite.',
          visualSchema: FIG.introLettre,
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p2_q3',
            'Une lettre spontanée commence ainsi : « Monsieur Traoré, qui a été mon maître de stage, m’a informé que votre service cherchait des développeurs. » Quelle stratégie d’introduction est utilisée ?',
            ['Se faire recommander', 'Montrer sa connaissance de l’entreprise', 'Citer une annonce', 'Mettre en avant une réussite'],
            0,
            'Le candidat s’appuie sur une personne qui le connaît et connaît l’entreprise : c’est une recommandation.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Annonce',
          stepTitle: 'Citer l’annonce',
          paragraphText:
            '• Le poste visé.\n' +
            '• Le support et la date de parution.\n' +
            '• Une phrase directe, sans détour.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p2_q4',
            'Laquelle de ces introductions convient à une lettre qui répond à une annonce ?',
            [
              '« Vivement intéressé par votre offre de technicien réseau parue le 5 mai sur votre site, je vous propose ma candidature. »',
              '« Salut, je cherche du travail, vous avez quelque chose ? »',
              '« Je suis né en 2004 dans une famille de six enfants. »',
              '« Votre entreprise ne recrute pas, mais je vous écris quand même. »',
            ],
            0,
            'L’introduction cite le poste, le support et la date de l’annonce, dans un registre soutenu.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Copie du CV',
          stepTitle: 'La lettre ne recopie pas le CV',
          paragraphText:
            '• Le CV liste ; la lettre **argumente**.\n' +
            '• Elle relie le parcours aux besoins de l’entreprise.\n' +
            '• Elle montre la motivation.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch5_p2_q5',
            'Une bonne lettre de motivation reprend, ligne par ligne, toutes les rubriques du CV.',
            false,
            'Elle développe quelques points du CV et montre ce que le candidat apportera : elle argumente au lieu de lister.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Connaissance',
          stepTitle: 'Montrer qu’on connaît l’entreprise',
          paragraphText:
            '• S’informer : produits, projets, valeurs.\n' +
            '• En parler en une phrase précise.\n' +
            '• Puis relier à son propre projet.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p2_q6',
            '« Votre plateforme de paiement mobile, lancée l’an dernier, simplifie déjà la vie de milliers de commerçants ; ce projet m’a séduit. » Quelle stratégie d’introduction cette phrase illustre-t-elle ?',
            ['Montrer sa connaissance de l’entreprise', 'Se faire recommander', 'Citer une annonce', 'Présenter une formule de politesse'],
            0,
            'Le candidat prouve qu’il s’est renseigné sur l’entreprise et sur ses réalisations.',
          ),
        },
        relierStep(
          7,
          'les introductions',
          'Associe chaque début de lettre à sa stratégie.',
          relier(
            'lmd_srit_l2_tef_ch5_p2_q7',
            'Relie chaque début de lettre à sa stratégie.',
            [
              ['« Suite à votre annonce du 3 juin… »', 'réponse à une annonce'],
              ['« Mon ancien professeur m’a conseillé… »', 'recommandation'],
              ['« Lauréat d’un concours de code… »', 'mise en avant d’une réussite'],
              ['« Votre application de santé en ligne… »', 'connaissance de l’entreprise'],
            ],
            'Une bonne accroche donne au recruteur l’envie de lire la suite.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p3`,
      order: 3,
      title: 'Le corps, la conclusion et la formule de politesse',
      summary: 'Construire le corps de la lettre (parcours puis apport pour l’entreprise), conclure pour obtenir un entretien et rédiger une formule de politesse correcte.',
      conceptExplanation:
        "**Le corps de la lettre** développe certains points du CV.\n" +
        "• Dans la **lettre spontanée**, le candidat ne connaît pas les compétences recherchées : il présente **toute** sa formation, ses stages et ses activités susceptibles d’intéresser le recruteur, puis il montre **ce qu’il peut apporter** : quels avantages l’entreprise gagne à le recruter ?\n" +
        "• Dans la **réponse à une annonce**, il **choisit** dans sa formation et son expérience les éléments qui **répondent au profil recherché**, puis il présente lui aussi les **bénéfices** pour l’entreprise.\n\n" +
        "Un bon corps suit souvent le plan **vous – moi – nous** : ce que je sais de vous (l’entreprise), ce que je sais faire (moi), ce que nous pourrions faire ensemble.\n\n" +
        "**La conclusion** sert à **maintenir le contact** et à **se faire inviter à l’entretien**. Exemple : « J’espère que ma candidature retiendra votre attention ; je me tiens à votre disposition pour un entretien. »\n\n" +
        "**La formule de politesse** est **détachée** de la conclusion et tient en **une seule phrase**. Elle reprend la **formule d’appel** du début. Exemple : « Je vous prie d’agréer, Monsieur le Directeur, l’expression de ma considération distinguée. »\n\n" +
        "La conclusion et la formule de politesse sont **les mêmes** pour une lettre spontanée et pour une réponse à une annonce. Dans une lettre, on évite « Cordialement », réservé aux e-mails, et on ne mélange pas les formules (« veuillez agréer » et « je vous prie d’agréer » ne s’emploient pas ensemble).",
      keyRule:
        'Corps : lettre spontanée = tout le parcours utile puis l’apport ; réponse à une annonce = ce qui répond au profil puis l’apport. Conclusion : maintenir le contact, demander un entretien. Formule de politesse : détachée, une phrase, reprend la formule d’appel ; identiques pour les deux formes de lettre.',
      workedExample: {
        title: 'Terminer une lettre de candidature',
        statement:
          'Moussa a écrit l’introduction et le corps de sa lettre adressée à « Madame la Directrice des ressources humaines ». Il hésite pour la fin entre : (A) « Voilà, j’attends votre réponse. Cordialement. » et (B) une conclusion suivie d’une formule de politesse. Rédiger la version correcte.',
        methodSteps: [
          'Écarter (A) : ton familier, pas de demande d’entretien, « Cordialement » réservé à l’e-mail.',
          'Conclusion : « Je serais heureux de vous exposer plus en détail mes motivations lors d’un entretien. »',
          'Formule de politesse détachée, en une phrase, qui reprend la formule d’appel : « Je vous prie d’agréer, Madame la Directrice des ressources humaines, l’expression de ma considération distinguée. »',
        ],
        conclusion: 'La fin de la lettre demande un entretien, puis salue avec la formule d’appel reprise mot pour mot.',
        visualSchema: FIG.spontaneeAnnonce,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Corps',
          stepTitle: 'Développer et montrer son apport',
          paragraphText:
            '• Développer les points forts du CV.\n' +
            '• Montrer ce que l’entreprise gagne à recruter.\n' +
            '• Plan possible : vous, moi, nous.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p3_q1',
            'Dans une réponse à une annonce, que doit surtout contenir le corps de la lettre ?',
            [
              'Les éléments de la formation et de l’expérience qui répondent au profil recherché, et l’apport pour l’entreprise',
              'La liste complète de toutes les écoles fréquentées depuis l’enfance',
              'Les défauts de l’entreprise',
              'Uniquement la formule de politesse',
            ],
            0,
            'Le candidat sélectionne ce qui correspond à l’annonce et montre les bénéfices pour l’entreprise.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Conclusion',
          stepTitle: 'Demander l’entretien',
          paragraphText:
            '• Maintenir le contact.\n' +
            '• Se rendre disponible pour un entretien.\n' +
            '• Ton courtois et confiant.',
          exercise: trou(
            'lmd_srit_l2_tef_ch5_p3_q2',
            'La conclusion d’une lettre de motivation a pour objectif de maintenir le contact et d’obtenir un ___.',
            ['entretien', 'licenciement', 'diplôme', 'communiqué'],
            0,
            'La lettre vise un rendez-vous avec le recruteur : l’entretien.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Politesse',
          stepTitle: 'Une phrase détachée',
          paragraphText:
            '• Séparée de la conclusion.\n' +
            '• Une seule phrase.\n' +
            '• Elle reprend la formule d’appel.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p3_q3',
            'Une lettre commence par « Monsieur le Directeur, ». Quelle formule de politesse est correcte ?',
            [
              '« Je vous prie d’agréer, Monsieur le Directeur, l’expression de ma considération distinguée. »',
              '« Bisous, à plus. »',
              '« Cordialement, Monsieur. »',
              '« Veuillez je vous prie agréer mes salutations. »',
            ],
            0,
            'La formule correcte reprend « Monsieur le Directeur » et utilise une tournure consacrée.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Spontanée',
          stepTitle: 'Le corps d’une lettre spontanée',
          paragraphText:
            '• On ne connaît pas le poste recherché.\n' +
            '• On présente toute la formation et l’expérience utiles.\n' +
            '• Puis les avantages pour l’entreprise.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p3_q4',
            'Pourquoi le corps d’une lettre spontanée présente-t-il plus largement la formation et les activités du candidat ?',
            [
              'Parce que le candidat ne sait pas quelles compétences l’entreprise recherche',
              'Parce qu’une lettre spontanée doit faire au moins trois pages',
              'Parce que le recruteur a publié une annonce très précise',
              'Parce qu’on n’y joint jamais de CV',
            ],
            0,
            'Sans annonce, le candidat montre tout ce qui peut intéresser l’entreprise, puis ce qu’il lui apporterait.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Constantes',
          stepTitle: 'Ce qui ne change pas',
          paragraphText:
            '• L’introduction et le corps varient selon la forme.\n' +
            '• La conclusion et la formule de politesse **ne varient pas**.\n' +
            '• « Cordialement » : pour l’e-mail, pas pour la lettre.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch5_p3_q5',
            'La conclusion et la formule de politesse sont différentes selon qu’il s’agit d’une lettre spontanée ou d’une réponse à une annonce.',
            false,
            'Seuls l’introduction et le corps changent ; la conclusion et la formule de politesse restent les mêmes.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Apport',
          stepTitle: 'Montrer les bénéfices',
          paragraphText:
            '• Relier une compétence à un besoin de l’entreprise.\n' +
            '• Un fait précis vaut mieux qu’un adjectif.\n' +
            '• « J’ai fait » plutôt que « je suis génial ».',
          exercise: qcm(
            'lmd_srit_l2_tef_ch5_p3_q6',
            'Quelle phrase montre le mieux l’apport d’un candidat à une entreprise qui développe des applications mobiles ?',
            [
              '« Lors de mon stage, j’ai développé une application de prise de rendez-vous utilisée par trois cliniques ; je pourrais mettre cette expérience au service de vos projets. »',
              '« Je suis le meilleur développeur du pays. »',
              '« J’ai besoin d’argent pour payer mes études. »',
              '« Je n’ai pas d’expérience, mais je veux bien essayer. »',
            ],
            0,
            'Un fait précis, relié aux projets de l’entreprise, prouve ce que le candidat peut apporter.',
          ),
        },
        relierStep(
          7,
          'les parties de la lettre',
          'Associe chaque partie de la lettre à son rôle.',
          relier(
            'lmd_srit_l2_tef_ch5_p3_q7',
            'Relie chaque partie de la lettre à son rôle.',
            [
              ['Introduction', 'capter l’attention'],
              ['Corps', 'développer le parcours et l’apport'],
              ['Conclusion', 'demander un entretien'],
              ['Formule de politesse', 'saluer en une phrase'],
            ],
            'Quatre parties, quatre rôles : la lettre avance vers l’entretien.',
          ),
        ),
      ],
    }),
  ],
};

export const TEF_CH6: CurriculumChapter = {
  id: C6,
  subjectId: 'lmd_tef',
  gradeLevel: 'lmd_srit_l2',
  order: 6,
  title: 'Chapitre 6 — La rédaction administrative',
  summary:
    'Définir la rédaction administrative et ses principes (clarté, concision, impersonnalité, politesse), appliquer ses exigences (responsabilité, intérêt général, réserve, hiérarchie), rédiger une lettre administrative et distinguer note de service, note d’information, communiqué et compte rendu.',
  contentVersion: 2,
  source: `${SOURCE}, partie III, chapitres 1 à 3`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p1`,
      order: 1,
      title: 'Définitions et principes de la rédaction administrative',
      summary: 'Définir la rédaction administrative et les écrits administratifs, connaître les quatre principes (clarté, concision, impersonnalité, politesse), les défauts à éviter et la structure d’un écrit administratif.',
      conceptExplanation:
        "**La rédaction administrative** est l’ensemble des **techniques d’élaboration et de mise en valeur** des documents produits et reçus par l’**administration** (publique ou privée), dans des **formes particulières** et avec un **langage spécifique**.\n\n" +
        "**Les écrits administratifs** sont les documents rédigés dans l’exercice de fonctions administratives ou émanant de l’administration. Ils ont un **contenu**, une **forme** et un **format uniforme** qui permettent au lecteur de reconnaître leur **caractère officiel**. La forme est essentielle : pour être reçu et compris, un document administratif doit être **bien présenté, lisible, clair, précis et impersonnel**.\n\n" +
        "**Quatre principes**\n" +
        "• **La clarté** : vocabulaire précis, phrases courtes, pas de style littéraire chargé, pas de tournures ambiguës.\n" +
        "• **La concision** : pas de phrases trop longues ni de répétitions ; dans l’administration, le temps compte, on va à l’essentiel.\n" +
        "• **L’impersonnalité** : l’écrit reflète l’**institution**, pas une personne ; le style est **neutre** et **objectif**, sans humeur ni marque affective.\n" +
        "• **La politesse** : elle est **codifiée**, avec des formules adaptées aux grades, aux situations et aux métiers.\n\n" +
        "**Les défauts à éviter** : le **cliché** et le mot passe-partout ; la **prolixité**, la lourdeur, la gaucherie ; l’**incohérence** ; l’**emphase** et le manque de naturel ; l’**imprécision**, l’**ambiguïté** et l’équivoque.\n\n" +
        "**La structure** d’un écrit administratif : l’**en-tête** (autorité ou service, référence, titre du document, lieu et date), l’**objet** (le contenu en une idée précise), le **développement** (clair, concis, précis, complet : faits, décisions, justifications) et la **formule de politesse**, adaptée au destinataire.",
      keyRule:
        'Rédaction administrative : techniques d’élaboration et de présentation des documents de l’administration, forme et langage spécifiques. Principes : clarté, concision, impersonnalité, politesse codifiée. Défauts : cliché, prolixité, incohérence, emphase, ambiguïté. Structure : en-tête, objet, développement, formule de politesse.',
      workedExample: {
        title: 'Réécrire une phrase administrative',
        statement:
          'Un agent écrit : « Suite à la survenue d’un certain nombre de problèmes divers et variés qui ont malheureusement eu lieu, il semblerait peut-être qu’il faille éventuellement envisager de déplacer la réunion, ce qui me rend franchement triste. » Repérer les défauts et réécrire la phrase.',
        methodSteps: [
          'Prolixité et répétitions : « divers et variés », « un certain nombre de », « qui ont eu lieu ».',
          'Imprécision : « il semblerait peut-être », « éventuellement envisager » ; on ne sait pas ce qui est décidé.',
          'Manque d’impersonnalité : « ce qui me rend franchement triste » exprime une humeur.',
          'Réécriture claire et concise : « En raison d’une panne du système de visioconférence, la réunion du 14 mars est reportée au 21 mars. »',
        ],
        conclusion: 'Une phrase administrative dit le fait, la décision et sa raison, sans détour ni émotion.',
        visualSchema: FIG.principes,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Rédaction administrative',
          stepTitle: 'Des formes et un langage spécifiques',
          paragraphText:
            '• Élaborer et présenter les documents de l’administration.\n' +
            '• Publique ou privée.\n' +
            '• Un format uniforme qui signale le caractère officiel.',
          visualSchema: FIG.structureEcrit,
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p1_q1',
            'Qu’est-ce qui permet au lecteur de reconnaître immédiatement le caractère officiel d’un écrit administratif ?',
            ['Sa forme et son format uniforme', 'Sa longueur', 'Ses illustrations en couleur', 'Son ton humoristique'],
            0,
            'Les écrits administratifs ont un format uniforme (en-tête, objet, références…) qui signale leur caractère officiel.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Principes',
          stepTitle: 'Clarté et concision',
          paragraphText:
            '• Mots précis, phrases courtes.\n' +
            '• Pas de répétitions ni de détours.\n' +
            '• Aller à l’essentiel.',
          visualSchema: FIG.principes,
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p1_q2',
            'Quelle phrase respecte le mieux les principes de clarté et de concision ?',
            [
              '« Les bureaux seront fermés le vendredi 22 mars pour maintenance. »',
              '« Il nous a semblé opportun, après mûre réflexion, de porter peut-être à votre connaissance une éventuelle fermeture. »',
              '« Pour des raisons diverses et variées, quelque chose pourrait se passer un jour. »',
              '« Comme le dit le poète, toute porte se ferme un jour. »',
            ],
            0,
            'La phrase donne le fait, la date et la raison, en peu de mots et sans ambiguïté.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Impersonnalité',
          stepTitle: 'L’institution parle, pas l’humeur',
          paragraphText:
            '• Style neutre et objectif.\n' +
            '• Aucune marque d’émotion.\n' +
            '• Politesse codifiée selon le grade et la situation.',
          exercise: trou(
            'lmd_srit_l2_tef_ch6_p1_q3',
            'Un écrit administratif reflète l’institution et non une personne : son style doit être neutre et objectif. C’est le principe d’___.',
            ['impersonnalité', 'emphase', 'ambiguïté', 'prolixité'],
            0,
            'L’impersonnalité met en avant l’administration, pas les sentiments du rédacteur.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Structure',
          stepTitle: 'En-tête, objet, développement, politesse',
          paragraphText:
            '• En-tête : autorité, référence, lieu, date.\n' +
            '• Objet : le contenu en une ligne.\n' +
            '• Développement, puis formule de politesse.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p1_q4',
            'Dans quel élément d’un écrit administratif trouve-t-on l’autorité émettrice, la référence, le lieu et la date ?',
            ['L’en-tête', 'L’objet', 'Le développement', 'La formule de politesse'],
            0,
            'L’en-tête identifie l’autorité ou le service, la référence, le lieu et la date.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Défauts',
          stepTitle: 'Le cliché et l’emphase',
          paragraphText:
            '• Mots passe-partout, formules toutes faites.\n' +
            '• Grandiloquence, manque de naturel.\n' +
            '• Ambiguïté : deux sens possibles.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch6_p1_q5',
            'Un style littéraire riche en images et en formules grandiloquentes rend un écrit administratif plus efficace.',
            false,
            'L’emphase et le style littéraire chargé sont des défauts : l’écrit administratif doit être simple et précis.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Objet',
          stepTitle: 'Un objet précis',
          paragraphText:
            '• Il annonce exactement le contenu.\n' +
            '• Une ligne si possible.\n' +
            '• Ni vague ni trop long.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p1_q6',
            'Lequel de ces objets convient à une lettre qui demande une salle pour une réunion ?',
            [
              'Objet : demande de mise à disposition d’une salle',
              'Objet : divers',
              'Objet : une petite chose',
              'Objet : lettre',
            ],
            0,
            'L’objet doit refléter précisément le contenu du message.',
          ),
        },
        relierStep(
          7,
          'les principes',
          'Associe chaque principe à sa règle.',
          relier(
            'lmd_srit_l2_tef_ch6_p1_q7',
            'Relie chaque principe à sa règle.',
            [
              ['Clarté', 'mots précis, phrases courtes'],
              ['Concision', 'aller à l’essentiel'],
              ['Impersonnalité', 'style neutre et objectif'],
              ['Politesse', 'formules adaptées au grade'],
            ],
            'Ces quatre principes rendent l’écrit administratif lisible et respectable.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p2`,
      order: 2,
      title: 'Les exigences : responsabilité, intérêt général, réserve, hiérarchie',
      summary: 'Comprendre le rôle de l’écrit administratif, les cinq règles pour bien rédiger et les quatre principes : intérêt général, responsabilité (« je » ou « nous », jamais « on »), obligation de réserve et hiérarchie (rapports vertical et horizontal).',
      conceptExplanation:
        "**La place de l’écrit administratif** : la rédaction administrative est un **outil de communication** de l’administration ; elle établit et améliore la relation avec les **usagers**. L’écrit administratif sert avant tout à **informer** et à **conserver** ; il procure de la **transparence**, règle des procédures et des litiges. Pour être respectée, l’administration doit se distinguer par la **rigueur**, la **responsabilité**, le **respect des règles** et la **qualité de ses écrits**.\n\n" +
        "**Cinq règles pour bien rédiger** : connaître **parfaitement le sujet** ; respecter la **clarté** ; ne garder que les **données essentielles** ; écrire dans un **style impersonnel** qui met en avant l’administration ; suivre un **ordre méthodique**.\n\n" +
        "**Quatre principes**\n" +
        "• **L’intérêt général** : l’écrit sert le public et le service, pas un intérêt privé.\n" +
        "• **La responsabilité** : elle refuse l’**anonymat** ; elle se traduit par l’**identité**, la **fonction** (qualité) et la **signature** du rédacteur. Le **« on »** n’a donc presque pas sa place : on écrit « **je** » pour engager la responsabilité personnelle du signataire (chef de service, directeur), « **nous** » pour une décision **collective ou institutionnelle**. L’administration assume ainsi ses décisions.\n" +
        "• **L’obligation de réserve** : l’agent s’exprime avec **retenue** et **modération** ; il n’étale ni ses opinions ni ses humeurs dans un écrit officiel.\n" +
        "• **La hiérarchie** : l’écrit respecte les **rangs**. On distingue le **rapport vertical**, du supérieur au subordonné (ou l’inverse), et le **rapport horizontal**, entre services de même niveau, dans la délibération ou la négociation.\n\n" +
        "**Impersonnalité et « je » ne se contredisent pas** : le style reste neutre (aucune émotion, aucun jugement personnel), mais le signataire assume la décision à la première personne.",
      keyRule:
        'L’écrit administratif informe et conserve. Quatre principes : intérêt général, responsabilité (identité, fonction, signature ; « je » pour le signataire, « nous » pour l’institution, pas de « on »), obligation de réserve (retenue), hiérarchie (rapports vertical et horizontal). Style neutre ET « je » responsable.',
      workedExample: {
        title: 'Supprimer les « on »',
        statement:
          'Le chef du service informatique signe une lettre : « On vous informe qu’on n’a pas pu installer le nouveau logiciel. On espère que vous comprendrez. » Réécrire la lettre selon le principe de responsabilité.',
        methodSteps: [
          'Repérer les « on » : ils cachent l’auteur de la décision et diluent la responsabilité.',
          'Le signataire engage sa responsabilité : « Je vous informe que… », ou « nous » si le service entier est concerné.',
          'Réécriture : « Je vous informe que nous n’avons pas pu installer le nouveau logiciel en raison d’une incompatibilité avec le serveur. J’espère que cette information vous permettra de prendre vos dispositions. »',
          'Le style reste neutre : aucune émotion, des faits et leur raison.',
        ],
        conclusion: 'Le « je » ou le « nous » montre qui décide et qui répond de la décision.',
        visualSchema: FIG.responsabilite,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Rôle',
          stepTitle: 'Informer et conserver',
          paragraphText:
            '• Un outil de communication avec les usagers.\n' +
            '• Il informe et garde une trace.\n' +
            '• Il apporte de la transparence.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p2_q1',
            'À quoi sert avant tout un écrit administratif ?',
            ['À informer et à conserver une trace', 'À divertir le lecteur', 'À exprimer les émotions de l’agent', 'À remplacer les règles'],
            0,
            'Document écrit, l’écrit administratif informe et conserve les traces de l’action administrative.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Responsabilité',
          stepTitle: 'Pas de « on »',
          paragraphText:
            '• Identité, fonction, signature.\n' +
            '• « Je » : la responsabilité du signataire.\n' +
            '• « Nous » : une décision collective ou institutionnelle.',
          visualSchema: FIG.responsabilite,
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p2_q2',
            'Selon le principe de responsabilité, comment le directeur doit-il réécrire « On vous informe que votre demande est acceptée » ?',
            [
              '« Je vous informe que votre demande est acceptée. »',
              '« On pourrait peut-être accepter votre demande. »',
              '« Quelqu’un a accepté votre demande. »',
              '« Votre demande, on verra. »',
            ],
            0,
            'Le signataire s’exprime à la première personne pour engager sa responsabilité.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Hiérarchie',
          stepTitle: 'Vertical et horizontal',
          paragraphText:
            '• **Vertical** : entre supérieur et subordonné.\n' +
            '• **Horizontal** : entre services de même niveau.\n' +
            '• Les formules s’adaptent au rang.',
          exercise: trou(
            'lmd_srit_l2_tef_ch6_p2_q3',
            'Une correspondance entre deux services de même niveau, pour délibérer ou négocier, relève du rapport ___.',
            ['horizontal', 'vertical', 'descendant', 'ascendant'],
            0,
            'Entre services de même niveau, le rapport est horizontal ; du supérieur au subordonné, il est vertical.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Bien rédiger',
          stepTitle: 'Cinq règles',
          paragraphText:
            '• Connaître parfaitement le sujet.\n' +
            '• Être clair ; ne garder que l’essentiel.\n' +
            '• Style impersonnel ; ordre méthodique.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p2_q4',
            'Avant de rédiger une lettre sur un incident de réseau, que doit d’abord faire l’agent ?',
            [
              'Bien connaître le sujet : les faits, les causes, les conséquences',
              'Choisir une police originale',
              'Écrire le plus long texte possible',
              'Donner son avis personnel sur ses collègues',
            ],
            0,
            'La première règle est d’avoir une connaissance parfaite du sujet à traiter.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Je et neutralité',
          stepTitle: 'Impersonnel ne veut pas dire anonyme',
          paragraphText:
            '• Style impersonnel : pas d’émotions, pas d’opinions.\n' +
            '• Mais le signataire dit « je » pour assumer.\n' +
            '• Les deux vont ensemble.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch6_p2_q5',
            'Puisque le style administratif est impersonnel, le signataire doit écrire « on » plutôt que « je ».',
            false,
            'L’impersonnalité exclut les émotions, pas le « je » : le « on » dilue la responsabilité et n’a presque pas sa place.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Réserve',
          stepTitle: 'L’obligation de réserve',
          paragraphText:
            '• L’agent s’exprime avec retenue.\n' +
            '• Ni opinions politiques ni humeurs dans un écrit officiel.\n' +
            '• Il sert l’intérêt général.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p2_q6',
            'Dans un rapport officiel, un agent ajoute : « Franchement, ce ministre est incompétent. » Quel principe ne respecte-t-il pas ?',
            ['L’obligation de réserve', 'La concision', 'La hiérarchie des titres', 'La mise en page'],
            0,
            'L’agent doit faire preuve de retenue : il n’exprime pas ses opinions personnelles dans un écrit officiel.',
          ),
        },
        relierStep(
          7,
          'les exigences',
          'Associe chaque principe à sa traduction concrète.',
          relier(
            'lmd_srit_l2_tef_ch6_p2_q7',
            'Relie chaque principe à sa traduction.',
            [
              ['Responsabilité', 'identité, fonction, signature'],
              ['Obligation de réserve', 'retenue et modération'],
              ['Hiérarchie', 'respect des rangs'],
              ['Intérêt général', 'servir le public'],
            ],
            'Ces exigences font de l’écrit administratif un acte responsable.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p3`,
      order: 3,
      title: 'La lettre administrative',
      summary: 'Définir la lettre administrative (ascendante, descendante, horizontale), connaître ses objectifs, ses quatre parties, les références, la formule d’appel, les formules de politesse et la mise en page.',
      conceptExplanation:
        "**La lettre administrative** est un document **officiel** par lequel l’administration communique avec une autre administration, un particulier, une entreprise, une institution ou un agent. Elle peut être :\n" +
        "• **ascendante** : du subordonné vers le supérieur ;\n" +
        "• **descendante** : du supérieur vers le subordonné ;\n" +
        "• **horizontale** : entre agents ou services de même niveau.\n\n" +
        "**Ses objectifs** : informer, demander, expliquer, répondre, rendre compte, attirer l’attention, exprimer une décision, confirmer une consigne.\n\n" +
        "**Ses quatre parties**\n" +
        "• l’**en-tête** : identité du service émetteur, références, numéro, lieu et date, coordonnées de l’expéditeur ;\n" +
        "• l’**objet** : concis, précis, une ligne si possible ;\n" +
        "• le **corps** : introduction (le contexte), développement (faits, explications, analyses), conclusion (décision ou demande clairement formulée), dans un style simple, clair, cohérent et impersonnel ;\n" +
        "• la **formule de politesse**, adaptée au rang du destinataire.\n\n" +
        "**Les éléments de présentation**\n" +
        "• les **coordonnées du destinataire** : nom et prénoms, fonction, service, adresse ;\n" +
        "• les **références**, pour classer le document : numéro d’enregistrement, identifiant du service, année (par exemple N° 245/DA/2026) ;\n" +
        "• la **formule d’appel**, avant le corps : « Monsieur le Ministre, », « Monsieur le Directeur général, », « Madame la Présidente du Conseil, », « Madame, Monsieur, » pour un usager ;\n" +
        "• la **mise en page** : feuille **A4**, marges équilibrées, interligne simple ou 1,15, police lisible, texte aligné à gauche ;\n" +
        "• un style **neutre**, **direct**, sans familiarité ni abréviations non officielles.\n\n" +
        "**Formules de politesse** : vers une autorité supérieure, « Veuillez agréer, Monsieur le Directeur, l’expression de ma considération distinguée » ; vers un partenaire externe, « Je vous prie de recevoir, Monsieur, mes salutations distinguées » ; vers un subordonné, la lettre se termine plutôt par une consigne : « Je vous prie d’exécuter avec diligence… ».",
      keyRule:
        'Lettre administrative : document officiel, ascendante, descendante ou horizontale. Parties : en-tête (service, références, lieu, date), objet (une ligne), corps (contexte, faits, décision ou demande), formule de politesse adaptée au rang. Références pour classer ; formule d’appel reprise dans la politesse ; A4, marges, police lisible, alignement à gauche.',
      workedExample: {
        title: 'Rédiger une demande de salle',
        statement:
          'Le responsable du service informatique d’une direction veut demander au directeur d’un établissement voisin sa salle polyvalente pour une réunion de travail, le vendredi 15 mars, de 9 h à 12 h. Rédiger le corps et la fin de la lettre.',
        methodSteps: [
          'Objet : « Demande de mise à disposition d’une salle ».',
          'Formule d’appel : « Monsieur le Directeur, ».',
          'Corps : « J’ai l’honneur de solliciter de votre bienveillance la mise à disposition de la salle polyvalente de votre établissement, le vendredi 15 mars, de 9 h à 12 h, dans le cadre d’une réunion de travail. »',
          'Formule de politesse : « Dans l’attente d’une suite favorable, je vous prie d’agréer, Monsieur le Directeur, l’expression de ma considération distinguée. » Puis la signature, le nom et la fonction.',
        ],
        conclusion: 'Objet précis, « J’ai l’honneur de… », demande claire, formule d’appel reprise dans la politesse.',
        visualSchema: FIG.lettreAdmin,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Sens',
          stepTitle: 'Ascendante, descendante, horizontale',
          paragraphText:
            '• **Ascendante** : du subordonné vers le supérieur.\n' +
            '• **Descendante** : du supérieur vers le subordonné.\n' +
            '• **Horizontale** : entre services de même niveau.',
          visualSchema: FIG.lettreAdmin,
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p3_q1',
            'Un technicien écrit à son directeur pour demander un congé. Quel type de lettre administrative rédige-t-il ?',
            ['Ascendante', 'Descendante', 'Horizontale', 'Circulaire'],
            0,
            'La lettre va du subordonné vers le supérieur : elle est ascendante.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Parties',
          stepTitle: 'Quatre parties',
          paragraphText:
            '• En-tête et objet.\n' +
            '• Corps : contexte, faits, décision ou demande.\n' +
            '• Formule de politesse.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p3_q2',
            'Dans le corps d’une lettre administrative, que doit contenir la conclusion ?',
            [
              'La décision ou la demande, clairement formulée',
              'Les coordonnées de l’expéditeur',
              'Le numéro d’enregistrement',
              'Une anecdote personnelle',
            ],
            0,
            'Le corps va du contexte aux faits, puis à une décision ou une demande claire.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Références',
          stepTitle: 'Classer le document',
          paragraphText:
            '• Numéro d’enregistrement.\n' +
            '• Identifiant du service, année.\n' +
            '• Placées dans l’en-tête.',
          exercise: trou(
            'lmd_srit_l2_tef_ch6_p3_q3',
            'Le numéro d’enregistrement, l’identifiant du service et l’année forment les ___ de la lettre, qui permettent de la classer.',
            ['références', 'formules d’appel', 'signatures', 'pièces jointes'],
            0,
            'Les références permettent de classer et de retrouver le document.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Politesse',
          stepTitle: 'Adapter la formule au rang',
          paragraphText:
            '• Autorité supérieure : « Veuillez agréer… considération distinguée ».\n' +
            '• Partenaire : « … mes salutations distinguées ».\n' +
            '• Reprendre la formule d’appel.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p3_q4',
            'Une lettre adressée à « Madame la Directrice générale, » se termine par une formule de politesse. Laquelle est correcte ?',
            [
              '« Veuillez agréer, Madame la Directrice générale, l’expression de ma considération distinguée. »',
              '« Cordialement, Madame. »',
              '« Merci et à bientôt. »',
              '« Veuillez agréer, Monsieur le Ministre, mes salutations. »',
            ],
            0,
            'La formule reprend exactement la formule d’appel et convient à une autorité supérieure.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Mise en page',
          stepTitle: 'La forme compte',
          paragraphText:
            '• Feuille A4, marges équilibrées.\n' +
            '• Police lisible, interligne simple ou 1,15.\n' +
            '• Pas d’abréviations non officielles ni de familiarité.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch6_p3_q5',
            'Dans une lettre administrative, on peut écrire « svp » et « pr » pour gagner de la place.',
            false,
            'Le style administratif exclut la familiarité et les abréviations non officielles.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Formules',
          stepTitle: '« J’ai l’honneur de… »',
          paragraphText:
            '• Formule d’ouverture d’une demande vers un supérieur.\n' +
            '• « J’ai l’honneur de solliciter… »\n' +
            '• « Dans l’attente d’une suite favorable… »',
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p3_q6',
            'Quelle phrase ouvre correctement une demande administrative adressée à un directeur ?',
            [
              '« J’ai l’honneur de solliciter de votre bienveillance une autorisation d’absence pour le 4 avril. »',
              '« Salut chef, je voudrais un jour de repos. »',
              '« Bon, il me faut un congé, c’est urgent. »',
              '« On voudrait éventuellement peut-être une absence. »',
            ],
            0,
            '« J’ai l’honneur de solliciter… » est la formule consacrée d’une demande dans une lettre ascendante.',
          ),
        },
        relierStep(
          7,
          'la lettre administrative',
          'Associe chaque élément de la lettre à son contenu.',
          relier(
            'lmd_srit_l2_tef_ch6_p3_q7',
            'Relie chaque élément à son contenu.',
            [
              ['En-tête', 'service émetteur et références'],
              ['Objet', 'le contenu en une ligne'],
              ['Formule d’appel', '« Monsieur le Directeur, »'],
              ['Formule de politesse', 'salutation adaptée au rang'],
            ],
            'Chaque élément a sa place fixe : le lecteur sait où chercher.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p4`,
      order: 4,
      title: 'Note de service, note d’information, communiqué et compte rendu',
      summary: 'Distinguer la note de service (consigne interne), la note d’information (informer sans ordonner), le communiqué (large public) et le compte rendu (rapporter fidèlement), avec leur structure.',
      conceptExplanation:
        "**La note de service** est un document **interne**. Elle sert à **donner une consigne**, rappeler une règle, réglementer un comportement, informer d’un changement, fixer une organisation. Elle est **courte, précise et directe**. Structure : **en-tête** (autorité émettrice, numéro de la note, date), **objet** en une ligne, **développement** (contexte si nécessaire, consigne ou décision, modalités d’application), **signature**. Elle n’a **ni formule de politesse ni tournure décorative**. Exemple : « Il est porté à la connaissance de l’ensemble du personnel que le respect strict des heures de travail est obligatoire. »\n\n" +
        "**La note d’information** informe le personnel, un service ou des agents d’un **fait**, d’un **événement**, d’une décision. Elle **ne donne aucun ordre**. Son développement expose l’événement, la **date et l’heure**, le **lieu**, la nature de l’information et les **personnes concernées**. Exemple : l’annonce d’une réunion de coordination des chefs de service.\n\n" +
        "**Le communiqué** porte une information à un **large public** (usagers, personnel, partenaires, médias) ; il est affiché, publié en ligne, envoyé par e-mail ou transmis aux médias. Il est **public**, **bref**, **clair**, **visible** et **officiel**. Son en-tête porte l’intitulé « **COMMUNIQUÉ** » ; le contenu donne le fait, les dates, les lieux, les dispositions, les personnes concernées ; une **signature** l’authentifie.\n\n" +
        "**Le compte rendu** rapporte **fidèlement** un événement, une réunion, une mission ou une activité, à une hiérarchie ou à une commission. Il est **objectif**, **neutre**, **fidèle aux faits**, **sans interprétation personnelle**. On distingue le compte rendu **de réunion** (participants, ordre du jour, interventions, décisions, recommandations, actions à mener), **de mission** (contexte et objectifs, activités, résultats, constats, difficultés, recommandations) et **d’événement**. Structure : en-tête (« COMPTE RENDU DE … »), **contexte**, **développement** (ordre chronologique ou thématique), **conclusion** (constats, recommandations, perspectives), signature.",
      keyRule:
        'Note de service : interne, donne une consigne, sans formule de politesse. Note d’information : informe sans ordonner (événement, date, lieu, personnes). Communiqué : large public, bref, visible, intitulé « COMMUNIQUÉ ». Compte rendu : rapporte fidèlement et objectivement (réunion, mission, événement) ; contexte, développement, conclusion.',
      workedExample: {
        title: 'Choisir le bon document',
        statement:
          'Le directeur d’une administration doit : (1) imposer à tous les agents de changer leur mot de passe avant vendredi ; (2) annoncer aux chefs de service une réunion le mercredi 20 mars à 10 h ; (3) prévenir les usagers que les guichets seront fermés le 22 mars ; (4) faire connaître à sa hiérarchie ce qui s’est dit et décidé lors de la réunion du 12 mars. Quel document pour chaque cas ?',
        methodSteps: [
          '(1) Une consigne interne obligatoire → **note de service**.',
          '(2) Informer d’un événement sans donner d’ordre → **note d’information**.',
          '(3) Une information pour un large public extérieur → **communiqué**.',
          '(4) Rapporter fidèlement une réunion → **compte rendu de réunion**.',
        ],
        conclusion: 'Le destinataire (interne ou public) et le but (ordonner, informer, rapporter) décident du document.',
        visualSchema: FIG.typesDocs,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Note de service',
          stepTitle: 'Une consigne interne',
          paragraphText:
            '• Interne à l’administration.\n' +
            '• Consigne, règle, nouvelle organisation.\n' +
            '• Courte, directe, **sans formule de politesse**.',
          visualSchema: FIG.noteService,
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p4_q1',
            'Le directeur veut imposer à tous les agents de verrouiller leur ordinateur avant de quitter leur bureau. Quel document rédige-t-il ?',
            ['Une note de service', 'Un communiqué de presse', 'Un compte rendu de mission', 'Une lettre de motivation'],
            0,
            'Une consigne interne adressée au personnel se donne par note de service.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Note d’information',
          stepTitle: 'Informer sans ordonner',
          paragraphText:
            '• Un fait, un événement, une décision.\n' +
            '• Date, heure, lieu, personnes concernées.\n' +
            '• Aucune consigne.',
          visualSchema: FIG.typesDocs,
          exercise: trou(
            'lmd_srit_l2_tef_ch6_p4_q2',
            'Le document interne qui annonce une réunion ou une visite sans donner d’ordre s’appelle une note d’___.',
            ['information', 'honoraires', 'frais', 'orientation'],
            0,
            'La note d’information informe simplement ; elle ne prescrit rien.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Communiqué',
          stepTitle: 'Pour un large public',
          paragraphText:
            '• Usagers, partenaires, médias.\n' +
            '• Public, bref, visible, officiel.\n' +
            '• Intitulé « COMMUNIQUÉ » et signature.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p4_q3',
            'Une administration veut prévenir tous les usagers, par affichage et sur son site, que ses bureaux seront fermés le vendredi pour maintenance. Quel document convient ?',
            ['Un communiqué', 'Une note de service', 'Un compte rendu', 'Une lettre ascendante'],
            0,
            'L’information vise un large public et doit être visible : c’est un communiqué.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Compte rendu',
          stepTitle: 'Rapporter fidèlement',
          paragraphText:
            '• Contexte : date, lieu, présidence, objet.\n' +
            '• Développement : chronologique ou par thème.\n' +
            '• Conclusion : constats, recommandations, actions.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p4_q4',
            'Dans un compte rendu de réunion, quels éléments doit-on retrouver ?',
            [
              'Les participants, l’ordre du jour, les interventions essentielles et les décisions prises',
              'Les opinions personnelles du rédacteur sur chaque participant',
              'Une formule d’appel et un slogan',
              'Uniquement la date de la prochaine réunion',
            ],
            0,
            'Le compte rendu de réunion relate fidèlement qui était là, ce qui a été dit et décidé.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Objectivité',
          stepTitle: 'Le compte rendu ne juge pas',
          paragraphText:
            '• Objectif, neutre, fidèle aux faits.\n' +
            '• Aucune interprétation personnelle.\n' +
            '• Les recommandations se fondent sur les constats.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch6_p4_q5',
            'Dans un compte rendu de réunion, le rédacteur peut écrire que l’intervention d’un collègue était « ennuyeuse et sans intérêt ».',
            false,
            'Le compte rendu rapporte les faits sans interprétation personnelle ni jugement.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Mission',
          stepTitle: 'Le compte rendu de mission',
          paragraphText:
            '• Contexte et objectifs de la mission.\n' +
            '• Activités, résultats, constats, difficultés.\n' +
            '• Recommandations.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch6_p4_q6',
            'Après trois jours passés à installer un réseau dans une antenne régionale, un technicien doit rendre compte à sa hiérarchie des activités menées, des résultats et des difficultés. Quel document rédige-t-il ?',
            ['Un compte rendu de mission', 'Un communiqué', 'Une note de service', 'Un curriculum vitae'],
            0,
            'Il rapporte une mission : contexte, activités, résultats, constats, difficultés, recommandations.',
          ),
        },
        relierStep(
          7,
          'les écrits administratifs',
          'Associe chaque document à son but.',
          relier(
            'lmd_srit_l2_tef_ch6_p4_q7',
            'Relie chaque document à son but.',
            [
              ['Note de service', 'donner une consigne interne'],
              ['Note d’information', 'informer sans ordonner'],
              ['Communiqué', 'informer un large public'],
              ['Compte rendu', 'rapporter fidèlement des faits'],
            ],
            'Le destinataire et le but décident du document à rédiger.',
          ),
        ),
      ],
    }),
  ],
};
