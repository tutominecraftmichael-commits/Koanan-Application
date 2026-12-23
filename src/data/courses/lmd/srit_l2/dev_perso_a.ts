import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, etoile, relation } from './_figures';

const C1 = 'lmd_srit_l2_dev_perso_ch1';
const C2 = 'lmd_srit_l2_dev_perso_ch2';
const SOURCE = 'SRIT L2 — Développement personnel';

const FIG = {
  leviers: etoile(
    'Les quatre leviers de la confiance en soi',
    'La confiance se construit par des preuves, des pas progressifs, de la bienveillance envers soi et des pensées réalistes.',
    'Confiance\nen soi',
    [
      { label: 'Prendre conscience\nde ses réussites', color: 'green' },
      { label: 'Dépasser\nses peurs', color: 'orange' },
      { label: 'S’accepter\n(qualités et défauts)', color: 'violet' },
      { label: 'Dialogue intérieur\npositif', color: 'blue' },
    ],
  ),
  echelle: chaines(
    'L’échelle des peurs : la prise de parole',
    'On monte une marche à la fois, de la plus facile à la plus difficile.',
    ['Marche', 'Action'],
    [
      ['1. la plus facile', 'parler 2 minutes\ndevant un miroir'],
      ['2. intermédiaire', 'présenter devant un\nami de confiance'],
      ['3. la plus difficile', 'donner son avis\nen réunion'],
    ],
    ['orange', 'green'],
  ),
  pensees: chaines(
    'Remplacer une pensée limitante',
    'On garde une phrase vraie, mais qui ouvre au lieu de bloquer.',
    ['Pensée limitante', 'Pensée positive réaliste'],
    [
      ['« Je ne suis pas assez\nbon pour réussir. »', '« Je suis capable de\nprogresser et d’apprendre. »'],
      ['« Je ne vais pas être\nà la hauteur. »', '« Je suis prêt à montrer\nmes compétences. »'],
      ['« Je rate toujours\ntout. »', '« J’ai déjà réussi des\nchoses difficiles. »'],
    ],
    ['orange', 'green'],
  ),
  postures: relation(
    'Trois façons de réagir',
    'S’affirmer, c’est respecter ses besoins ET ceux de l’autre.',
    ['Posture', 'Ce que fait la personne', 'Exemple', 'Effet'],
    [
      ['Passive', 'se tait, cède, n’exprime pas ses besoins', '« Ce n’est pas grave… » (alors que ça l’est)', 'frustration, on profite d’elle'],
      ['Agressive', 'impose, attaque, juge la personne', '« Tu ne m’écoutes jamais ! »', 'conflit, relation abîmée'],
      ['Assertive (affirmée)', 'exprime clairement ses besoins avec respect', '« J’aimerais que mes idées soient discutées. »', 'respect mutuel, solution'],
    ],
  ),
  desc: chaines(
    'Le modèle DESC',
    'Quatre temps pour exprimer un besoin sans créer de conflit.',
    ['Étape', 'Exemple en équipe'],
    [
      ['D — Décrire les faits,\nsans jugement', '« À la dernière réunion, mes\nidées n’ont pas été discutées. »'],
      ['E — Exprimer\nson ressenti', '« J’ai eu l’impression que ma\ncontribution comptait peu. »'],
      ['S — Spécifier\nsa demande', '« Je souhaite que mes idées\nsoient entendues. »'],
      ['C — Conséquences\npositives', '« Cela enrichirait le projet\net notre collaboration. »'],
    ],
    ['violet', 'blue'],
  ),
  coussin: chaines(
    'Recevoir une critique : la technique du coussin',
    'On amortit la critique pour répondre au lieu de réagir.',
    ['Étape', 'Phrase type'],
    [
      ['1. accueillir, sans être\nforcé d’être d’accord', '« Merci pour ton retour,\nje comprends ton point de vue. »'],
      ['2. demander des\nprécisions', '« Peux-tu me donner\nun exemple précis ? »'],
      ['3. donner son point\nde vue calmement', '« Voici comment j’ai vu\nla situation de mon côté… »'],
    ],
    ['blue', 'green'],
  ),
  desamorcage: chaines(
    'Le désamorçage émotionnel',
    'Reconnaître, nommer, accepter : l’émotion perd de sa force et l’on peut agir calmement.',
    ['Étape', 'En retard à un rendez-vous'],
    [
      ['1. reconnaître\nl’émotion', '« Je sens quelque chose\nmonter en moi. »'],
      ['2. la nommer', '« C’est de l’angoisse et\nde la frustration. »'],
      ['3. l’accepter sans\njugement', '« C’est normal dans cette\nsituation ; je respire. »'],
    ],
    ['violet', 'green'],
  ),
  automatiques: relation(
    'Pensées automatiques et pensées équilibrées',
    'La pensée automatique surgit seule ; la pensée équilibrée se choisit.',
    ['Situation', 'Pensée automatique', 'Pensée équilibrée'],
    [
      ['Avant un examen', '« Je vais échouer, tout le monde va me juger. »', '« Je me concentre sur ce que je sais faire. »'],
      ['Sur un projet difficile', '« Je ne suis pas à la hauteur. »', '« J’avance une étape à la fois ; j’ai les compétences. »'],
      ['Après une remarque', '« Il me déteste. »', '« Il critique un travail, pas ma personne. »'],
    ],
  ),
  ecoute: etoile(
    'L’écoute active en quatre gestes',
    'Écouter pour comprendre, pas pour répondre.',
    'Écoute\nactive',
    [
      { label: 'Écouter sans\ninterrompre', color: 'blue' },
      { label: 'Poser des questions\nouvertes', color: 'violet' },
      { label: 'Reformuler\npour vérifier', color: 'green' },
      { label: 'Encourager par\nle non verbal', color: 'orange' },
    ],
  ),
  validation: relation(
    'Minimiser ou valider une émotion',
    'Valider, ce n’est pas être d’accord : c’est reconnaître que le ressenti de l’autre est réel.',
    ['Situation', 'Réponse qui minimise', 'Réponse qui valide'],
    [
      ['Un ami est déçu par sa note', '« Ce n’est rien, ça va aller ! »', '« Je comprends que tu sois déçu. »'],
      ['Un collègue est stressé par un projet', '« Tu exagères, ce n’est pas si dur. »', '« Ça a l’air d’être beaucoup de pression. »'],
      ['Une camarade a peur de l’oral', '« Arrête, tout le monde y arrive. »', '« C’est normal d’avoir le trac avant un oral. »'],
    ],
  ),
};

export const DP_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_dev_perso',
  gradeLevel: 'lmd_srit_l2',
  order: 1,
  title: 'Chapitre 1 — Confiance en soi et affirmation de soi',
  summary:
    'Renforcer sa confiance en soi (journal de réussites, échelle des peurs, acceptation de soi, dialogue intérieur positif), puis s’affirmer : clarifier ses objectifs, exprimer ses besoins avec le modèle DESC et recevoir les critiques avec la technique du coussin.',
  contentVersion: 2,
  source: `${SOURCE}, module 1`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Renforcer la confiance en soi',
      summary: 'Développer la confiance en soi par la prise de conscience de ses réussites, le dépassement progressif de ses peurs, l’acceptation de soi et le dialogue intérieur positif.',
      conceptExplanation:
        "La **confiance en soi**, c’est croire en sa **capacité à agir** et à réussir ce que l’on entreprend. Elle ne tombe pas du ciel : elle se **construit**, grâce à quatre leviers.\n\n" +
        "**1. Prendre conscience de ses réussites.** Nos réussites sont des **preuves concrètes** de nos capacités. Exercice : le **journal de réussites**. Chaque soir, on note **trois accomplissements** de la journée, même petits (« j’ai osé poser une question en cours », « j’ai fini un exercice difficile malgré la fatigue »). À la fin du mois, on les **relit** et l’on mesure ses progrès. On cesse ainsi de ne voir que ses erreurs.\n\n" +
        "**2. Dépasser ses peurs.** La peur (de parler en public, d’échouer, d’être jugé) freine la confiance. On l’affronte **progressivement** avec l’**échelle des peurs** : lister ses peurs, les **classer** de la plus facile à la plus difficile, puis franchir des **étapes intermédiaires**. Pour la prise de parole : parler deux minutes devant un miroir, puis devant un ami, puis donner son avis en réunion.\n\n" +
        "**3. S’accepter.** L’**acceptation de soi** consiste à reconnaître ses **qualités et ses défauts sans jugement excessif**. Exercice : la **lettre à soi-même**, où l’on décrit ses qualités et ses compétences avec bienveillance, **comme à un ami proche**, et que l’on relit dans les moments de doute.\n\n" +
        "**4. Pratiquer le dialogue intérieur positif.** On **reformule** les pensées limitantes en affirmations **encourageantes et réalistes** : « Je ne suis pas assez bon » devient « Je suis capable de progresser et d’apprendre ». Il ne s’agit pas de se mentir (« je suis le meilleur ») mais de remplacer une phrase qui bloque par une phrase **vraie** qui fait avancer.",
      keyRule:
        'Confiance en soi : quatre leviers. Réussites (journal : 3 accomplissements par soir, bilan mensuel) ; peurs (échelle : classer, puis étapes progressives) ; acceptation de soi (lettre à soi-même, qualités et défauts sans jugement excessif) ; dialogue intérieur positif (pensée limitante → affirmation positive et réaliste).',
      workedExample: {
        title: 'Aider une étudiante qui doute',
        statement:
          'Fatou, étudiante en Licence 2, doit présenter son projet de réseau devant la classe dans un mois. Elle se dit : « Je suis nulle à l’oral, je vais bafouiller. » Elle ne remarque jamais ce qu’elle réussit. Proposer un plan pour renforcer sa confiance.',
        methodSteps: [
          'Journal de réussites : chaque soir, noter trois réussites (« j’ai expliqué le routage à un camarade »).',
          'Échelle des peurs : semaine 1, répéter devant un miroir ; semaine 2, devant une amie ; semaine 3, devant un petit groupe.',
          'Dialogue intérieur : remplacer « je suis nulle à l’oral » par « je progresse à chaque répétition ».',
          'Lettre à soi-même : lister ses qualités (rigueur, sens de l’explication) et la relire la veille de la présentation.',
        ],
        conclusion: 'La confiance vient des preuves accumulées et des petits pas, pas d’une simple décision.',
        visualSchema: FIG.leviers,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Confiance',
          stepTitle: 'Croire en sa capacité à agir',
          paragraphText:
            '• La confiance en soi se **construit**.\n' +
            '• Quatre leviers : réussites, peurs, acceptation, dialogue intérieur.\n' +
            '• Chacun se travaille par un exercice concret.',
          visualSchema: FIG.leviers,
          exercise: qcm(
            `${C1}_p1_q1`,
            'Parmi ces actions, laquelle fait partie des quatre leviers de la confiance en soi ?',
            [
              'Prendre conscience de ses réussites',
              'Éviter toutes les situations qui font peur',
              'Se comparer sans cesse aux meilleurs',
              'Ne penser qu’à ses erreurs pour ne plus les refaire',
            ],
            0,
            'Les réussites sont des preuves de nos capacités ; éviter ses peurs ou ne voir que ses erreurs affaiblit la confiance.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Réussites',
          stepTitle: 'Le journal de réussites',
          paragraphText:
            '• Chaque soir : trois accomplissements, même petits.\n' +
            '• À la fin du mois : relire et se féliciter.\n' +
            '• On ancre l’idée « je suis capable ».',
          exercise: trou(
            `${C1}_p1_q2`,
            'Dans le journal de réussites, on note chaque soir quelques accomplissements de la journée, puis on les relit lors d’un bilan ___.',
            ['mensuel', 'décennal', 'annuel uniquement', 'jamais'],
            0,
            'Le bilan de fin de mois permet de mesurer ses progrès et de se féliciter.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Peurs',
          stepTitle: 'L’échelle des peurs',
          paragraphText:
            '• Lister ses peurs.\n' +
            '• Les classer de la plus facile à la plus difficile.\n' +
            '• Franchir des étapes progressives.',
          visualSchema: FIG.echelle,
          exercise: qcm(
            `${C1}_p1_q3`,
            'Un étudiant a très peur de parler en public. Selon l’échelle des peurs, par quoi doit-il commencer ?',
            [
              'Une étape facile, comme parler quelques minutes devant un miroir',
              'Un discours devant tout l’amphithéâtre dès demain',
              'Refuser toutes les présentations orales',
              'Attendre que la peur disparaisse toute seule',
            ],
            0,
            'On commence par la marche la plus facile, puis on monte progressivement.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Acceptation',
          stepTitle: 'S’accepter sans se juger',
          paragraphText:
            '• Reconnaître ses qualités **et** ses défauts.\n' +
            '• Sans jugement excessif.\n' +
            '• Lettre à soi-même : écrire comme à un ami proche.',
          exercise: qcm(
            `${C1}_p1_q4`,
            'Quelle phrase traduit le mieux l’acceptation de soi ?',
            [
              '« J’ai des défauts, comme tout le monde, et aussi de vraies qualités sur lesquelles je peux m’appuyer. »',
              '« Je n’ai aucun défaut. »',
              '« Je n’ai que des défauts. »',
              '« Mes défauts sont la faute des autres. »',
            ],
            0,
            'S’accepter, c’est reconnaître ses qualités et ses défauts avec lucidité et bienveillance.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Dialogue intérieur',
          stepTitle: 'Positif ne veut pas dire irréaliste',
          paragraphText:
            '• On remplace une pensée qui bloque.\n' +
            '• Par une phrase **vraie** qui fait avancer.\n' +
            '• « Je suis le meilleur » n’est pas réaliste.',
          visualSchema: FIG.pensees,
          exercise: qcm(
            `${C1}_p1_q5`,
            'Avant un entretien de stage, Yao pense : « Je ne vais pas être à la hauteur. » Quelle reformulation applique correctement le dialogue intérieur positif ?',
            [
              '« Je suis prêt à montrer mes compétences et je vais donner le meilleur de moi-même. »',
              '« Je suis le meilleur candidat du monde, ils seraient fous de me refuser. »',
              '« De toute façon, je n’aurai jamais ce stage. »',
              '« Je n’y vais pas, c’est plus simple. »',
            ],
            0,
            'La bonne reformulation est positive ET réaliste ; l’excès de confiance comme le pessimisme sont à éviter.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Nouveau poste',
          stepTitle: 'Les premiers jours dans un stage',
          paragraphText:
            '• On se sent souvent submergé au début.\n' +
            '• Noter chaque soir ce que l’on a appris.\n' +
            '• On voit ses progrès au lieu de ses hésitations.',
          exercise: vraiFaux(
            `${C1}_p1_q6`,
            'Pour renforcer sa confiance au début d’un stage, il vaut mieux noter chaque soir uniquement ses erreurs de la journée.',
            false,
            'Noter ses réussites, même petites (une tâche apprise, un nom retenu), renforce la confiance ; ne voir que ses erreurs la fragilise.',
          ),
        },
        relierStep(
          7,
          'la confiance en soi',
          'Associe chaque levier à son exercice.',
          relier(
            `${C1}_p1_q7`,
            'Relie chaque levier à son exercice.',
            [
              ['Prendre conscience de ses réussites', 'le journal de réussites'],
              ['Dépasser ses peurs', 'l’échelle des peurs'],
              ['S’accepter', 'la lettre à soi-même'],
              ['Dialogue intérieur positif', 'reformuler une pensée limitante'],
            ],
            'Pratiqués régulièrement, ces quatre exercices construisent une confiance solide.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'S’affirmer : objectifs, besoins et modèle DESC',
      summary: 'Distinguer les postures passive, agressive et assertive, clarifier ses objectifs et ses valeurs, puis exprimer un besoin avec le modèle DESC (Décrire, Exprimer, Spécifier, Conséquences).',
      conceptExplanation:
        "**S’affirmer** (être **assertif**), c’est exprimer clairement ses idées, ses besoins et ses limites **en respectant l’autre**. On le distingue de deux attitudes déséquilibrées :\n" +
        "• la posture **passive** : on se tait, on cède, on n’ose pas dire ce dont on a besoin ; la frustration s’accumule ;\n" +
        "• la posture **agressive** : on impose, on attaque, on juge la personne (« tu ne m’écoutes jamais ! ») ; la relation s’abîme ;\n" +
        "• la posture **assertive** : on dit ce que l’on vit et ce que l’on souhaite, **sans agressivité ni passivité** ; elle crée un climat de **respect mutuel**.\n\n" +
        "**Clarifier ses objectifs et ses valeurs.** Avant de s’affirmer, il faut savoir **ce que l’on veut** et **ce qui compte pour soi**. On se demande : qu’est-ce qui est important pour moi dans mes relations ? quels sont mes objectifs à court et à long terme ? Des objectifs **alignés sur ses valeurs** rendent la parole **cohérente et authentique** : si l’honnêteté est une valeur clé, on reste transparent dans ses échanges.\n\n" +
        "**Exprimer ses besoins avec le modèle DESC**, une technique de communication assertive en quatre temps :\n" +
        "• **D — Décrire** la situation de façon **factuelle**, sans jugement : « Lors de la dernière réunion, plusieurs de mes idées n’ont pas été discutées. »\n" +
        "• **E — Exprimer** son **ressenti**, à la première personne : « J’ai eu l’impression que ma contribution n’était pas valorisée. »\n" +
        "• **S — Spécifier** clairement sa **demande** : « Je souhaiterais que mes idées soient entendues et discutées. »\n" +
        "• **C — Conséquences** positives si la demande est satisfaite : « Cela enrichirait le projet et renforcerait notre collaboration. »",
      keyRule:
        'S’affirmer = exprimer ses besoins avec respect (assertif), ni passif (se taire, céder) ni agressif (imposer, juger). Clarifier d’abord ses objectifs et ses valeurs. Modèle DESC : Décrire les faits sans jugement, Exprimer son ressenti (« je »), Spécifier sa demande, Conséquences positives.',
      workedExample: {
        title: 'Un binôme qui ne travaille pas',
        statement:
          'Dans un projet de programmation à deux, Ibrahim fait presque tout le code ; son binôme, Serge, arrive en retard aux séances et n’a rendu aucune partie depuis deux semaines. Ibrahim hésite entre se taire et exploser. Rédiger son message avec le modèle DESC.',
        methodSteps: [
          'D : « Depuis deux semaines, je code seul les fonctions du projet et tu n’as encore rendu aucune partie. »',
          'E : « Je me sens dépassé et un peu seul face à l’échéance. »',
          'S : « J’aimerais qu’on se répartisse les modules dès aujourd’hui, avec une date pour chacun. »',
          'C : « Ainsi, on rendra un projet complet à temps et on aura tous les deux une bonne note. »',
        ],
        conclusion: 'Ibrahim ne se tait pas (passif) et n’accuse pas (agressif) : il décrit, exprime, demande et motive.',
        visualSchema: FIG.desc,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Assertivité',
          stepTitle: 'Ni passif, ni agressif',
          paragraphText:
            '• **Passif** : se taire, céder.\n' +
            '• **Agressif** : imposer, attaquer, juger.\n' +
            '• **Assertif** : exprimer ses besoins en respectant l’autre.',
          visualSchema: FIG.postures,
          exercise: qcm(
            `${C1}_p2_q1`,
            'Un camarade emprunte sans cesse les notes de Mariam sans les rendre à temps. Mariam ne dit rien, mais elle est très agacée. Quelle posture adopte-t-elle ?',
            ['Passive', 'Assertive', 'Agressive', 'Empathique'],
            0,
            'Elle se tait et n’exprime pas son besoin : c’est la posture passive, source de frustration.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Objectifs et valeurs',
          stepTitle: 'Savoir ce que l’on veut',
          paragraphText:
            '• Qu’est-ce qui est important pour moi ?\n' +
            '• Quels objectifs à court et à long terme ?\n' +
            '• Des objectifs alignés sur ses valeurs → une parole authentique.',
          exercise: qcm(
            `${C1}_p2_q2`,
            'Pourquoi faut-il clarifier ses objectifs et ses valeurs avant de chercher à s’affirmer ?',
            [
              'Pour rester cohérent dans ses actions et parler avec plus d’assurance',
              'Pour pouvoir changer d’avis à chaque discussion',
              'Pour imposer ses idées aux autres',
              'Pour éviter de parler de soi',
            ],
            0,
            'Savoir ce que l’on veut et ce qui compte pour soi rend la communication cohérente et sincère.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'DESC',
          stepTitle: 'Décrire, Exprimer, Spécifier, Conséquences',
          paragraphText:
            '• **D** : les faits, sans jugement.\n' +
            '• **E** : son ressenti ; **S** : sa demande précise.\n' +
            '• **C** : les effets positifs pour tous.',
          visualSchema: FIG.desc,
          exercise: trou(
            `${C1}_p2_q3`,
            'Dans le modèle DESC, l’étape « S » consiste à ___ clairement sa demande.',
            ['spécifier', 'supprimer', 'subir', 'soupçonner'],
            0,
            'S = Spécifier : dire précisément ce que l’on souhaite.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Décrire',
          stepTitle: 'Des faits, pas des jugements',
          paragraphText:
            '• Un fait se constate : date, action, chiffre.\n' +
            '• Un jugement étiquette la personne.\n' +
            '• « Tu es paresseux » n’est pas une description.',
          exercise: qcm(
            `${C1}_p2_q4`,
            'Laquelle de ces phrases respecte l’étape « D » (Décrire) du modèle DESC ?',
            [
              '« Tu es arrivé après le début des trois dernières séances de travail. »',
              '« Tu es vraiment quelqu’un de pas sérieux. »',
              '« Tu fais toujours n’importe quoi. »',
              '« Tout le monde sait que tu es paresseux. »',
            ],
            0,
            'La bonne réponse décrit un fait vérifiable ; les autres sont des jugements sur la personne.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Agressivité',
          stepTitle: 'S’affirmer n’est pas attaquer',
          paragraphText:
            '• Hausser le ton n’est pas s’affirmer.\n' +
            '• L’assertivité respecte l’autre.\n' +
            '• On parle de soi (« je ») plutôt que d’accuser (« tu »).',
          exercise: vraiFaux(
            `${C1}_p2_q5`,
            'Crier « Tu ne m’écoutes jamais ! » en réunion est une bonne façon de s’affirmer, car on exprime clairement son mécontentement.',
            false,
            'C’est une posture agressive : elle juge la personne et abîme la relation. L’assertivité exprime le besoin avec respect.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Conséquences',
          stepTitle: 'Motiver sa demande',
          paragraphText:
            '• Montrer ce que la demande apporte.\n' +
            '• Pour soi ET pour l’autre.\n' +
            '• L’autre a une raison d’accepter.',
          exercise: qcm(
            `${C1}_p2_q6`,
            'Une étudiante demande à son groupe de fixer une réunion fixe chaque semaine. Quelle phrase correspond à l’étape « C » (Conséquences) du modèle DESC ?',
            [
              '« Cela nous permettrait de suivre l’avancement et d’éviter le rush avant la remise. »',
              '« La semaine dernière, personne n’est venu. »',
              '« Je me sens un peu découragée. »',
              '« Je veux une réunion chaque lundi à 18 h. »',
            ],
            0,
            'L’étape C présente les effets positifs de la demande ; les autres phrases correspondent à D, E et S.',
          ),
        },
        relierStep(
          7,
          'le modèle DESC',
          'Associe chaque lettre du modèle à son rôle.',
          relier(
            `${C1}_p2_q7`,
            'Relie chaque lettre à son rôle.',
            [
              ['D', 'décrire les faits'],
              ['E', 'exprimer son ressenti'],
              ['S', 'spécifier sa demande'],
              ['C', 'montrer les effets positifs'],
            ],
            'Dans cet ordre, le message reste factuel, sincère, précis et motivant.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Recevoir et gérer les critiques',
      summary: 'Accueillir une critique sans se sentir attaqué ni devenir défensif grâce à la technique du coussin : accueillir, demander des précisions, donner son point de vue calmement, puis agir.',
      conceptExplanation:
        "Pour s’affirmer tout en gardant des relations équilibrées, il faut savoir **recevoir une critique** sans se sentir **attaqué** et sans devenir **défensif** (se justifier, nier, contre-attaquer). Bien accueillie, une critique est une **source d’amélioration**.\n\n" +
        "**La technique du coussin** (en anglais *cushioning*) consiste à **amortir** la critique pour éviter de réagir sous le coup de l’émotion et pour répondre de façon **constructive** :\n" +
        "• **Accueillir** la critique, **sans être obligé d’être d’accord** : « Je comprends ton point de vue », « Merci de m’avoir fait part de ton ressenti. »\n" +
        "• **Demander des précisions** pour comprendre le fond : « Peux-tu me donner un exemple précis ? »\n" +
        "• **Donner son point de vue calmement**, ou reformuler : « Je comprends que cela ait pu te gêner. Voici comment j’ai perçu la situation de mon côté… »\n" +
        "• Puis, si la critique est juste, **s’engager** sur une action concrète.\n\n" +
        "Accueillir une critique ne veut pas dire **se soumettre** : on peut l’écouter, la comprendre, puis **exprimer son désaccord** avec calme. Ce qui compte, c’est de répondre au **contenu** de la critique, et non à l’émotion qu’elle provoque.",
      keyRule:
        'Recevoir une critique : ni attaqué, ni défensif. Technique du coussin : accueillir (sans forcément être d’accord), demander des précisions (un exemple), donner son point de vue calmement, puis s’engager sur une action si la critique est juste.',
      workedExample: {
        title: 'Une critique du chef de projet',
        statement:
          'Pendant son stage, Adjoua entend son tuteur lui dire : « Tu ne communiques pas assez avec l’équipe sur l’avancement de tes tâches. » Elle a envie de répondre : « Ce n’est pas vrai, je travaille dur ! » Proposer une réponse avec la technique du coussin.',
        methodSteps: [
          'Accueillir : « Merci pour ce retour. »',
          'Demander des précisions : « Peux-tu me dire à quels moments tu as ressenti ce manque d’information ? »',
          'Donner son point de vue : « Je préférais terminer avant d’en parler ; je comprends que cela vous ait laissés sans nouvelles. »',
          'S’engager : « Je ferai désormais un point rapide chaque matin sur mes avancées. »',
        ],
        conclusion: 'Adjoua transforme la critique en amélioration concrète au lieu de se justifier.',
        visualSchema: FIG.coussin,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Critique',
          stepTitle: 'Une source d’amélioration',
          paragraphText:
            '• Ne pas se sentir attaqué.\n' +
            '• Ne pas devenir défensif : se justifier, nier, contre-attaquer.\n' +
            '• Écouter le contenu, pas l’émotion.',
          exercise: qcm(
            `${C1}_p3_q1`,
            'Lors d’une revue de code, un collègue signale que les fonctions de Koné manquent de commentaires. Quelle réaction est défensive ?',
            [
              '« Toi non plus, tu ne commentes jamais ton code ! »',
              '« Merci, peux-tu me montrer un exemple ? »',
              '« Je vais ajouter des commentaires aux fonctions principales. »',
              '« Je comprends, c’est vrai que certaines fonctions sont longues. »',
            ],
            0,
            'Contre-attaquer est une réaction défensive ; les trois autres accueillent la critique.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Coussin',
          stepTitle: 'Amortir la critique',
          paragraphText:
            '• Accueillir : « Merci pour ton retour. »\n' +
            '• Demander des précisions : « Un exemple ? »\n' +
            '• Donner son point de vue calmement.',
          visualSchema: FIG.coussin,
          exercise: trou(
            `${C1}_p3_q2`,
            'La technique du ___ consiste à amortir une critique pour y répondre calmement et de façon constructive.',
            ['coussin', 'miroir', 'sandwich', 'marteau'],
            0,
            'La technique du coussin (cushioning) amortit la critique pour éviter une réaction émotionnelle.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Précisions',
          stepTitle: 'Comprendre le fond',
          paragraphText:
            '• Une critique vague est difficile à corriger.\n' +
            '• Demander un exemple précis.\n' +
            '• On sait alors quoi améliorer.',
          exercise: qcm(
            `${C1}_p3_q3`,
            'Un enseignant dit à un étudiant : « Ton rapport n’est pas clair. » Quelle question permet le mieux de comprendre le fond de la critique ?',
            [
              '« Pouvez-vous m’indiquer un passage qui vous a paru peu clair ? »',
              '« Pourquoi êtes-vous toujours contre moi ? »',
              '« Les autres rapports sont-ils meilleurs ? »',
              '« Est-ce que je dois tout recommencer ? »',
            ],
            0,
            'Demander un exemple précis permet de savoir exactement ce qu’il faut corriger.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'S’engager',
          stepTitle: 'Transformer la critique en action',
          paragraphText:
            '• Si la critique est juste : une action concrète.\n' +
            '• Dire quand et comment on va changer.\n' +
            '• Puis tenir son engagement.',
          exercise: qcm(
            `${C1}_p3_q4`,
            'Après une critique juste sur ses retards, quelle réponse montre le mieux un engagement concret ?',
            [
              '« Je partirai plus tôt et je préviendrai l’équipe en cas d’imprévu. »',
              '« Je vais faire des efforts, on verra. »',
              '« C’est à cause des embouteillages, je n’y peux rien. »',
              '« Tout le monde est en retard parfois. »',
            ],
            0,
            'Un engagement concret dit ce que l’on va faire ; les autres réponses restent vagues ou se justifient.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Accord',
          stepTitle: 'Accueillir n’est pas se soumettre',
          paragraphText:
            '• On peut écouter une critique et ne pas être d’accord.\n' +
            '• On exprime alors son désaccord calmement.\n' +
            '• Avec des faits, sans agressivité.',
          exercise: vraiFaux(
            `${C1}_p3_q5`,
            'Avec la technique du coussin, on est obligé d’accepter toutes les critiques, même celles que l’on juge fausses.',
            false,
            'On accueille la critique sans être obligé d’être d’accord ; on peut ensuite donner son point de vue calmement.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Point de vue',
          stepTitle: 'Exprimer un désaccord calmement',
          paragraphText:
            '• Reconnaître le ressenti de l’autre.\n' +
            '• Puis présenter sa propre vision.\n' +
            '• « Voici comment j’ai vu la situation… »',
          exercise: qcm(
            `${C1}_p3_q6`,
            'Un camarade reproche à Awa d’avoir « tout décidé seule » pour l’exposé. Awa pense que tout le monde avait été consulté. Quelle réponse est la plus constructive ?',
            [
              '« Je comprends que tu l’aies ressenti ainsi. De mon côté, j’avais posé la question dans le groupe ; voyons comment mieux décider ensemble. »',
              '« C’est faux, tu mens. »',
              '« D’accord, je suis nulle, je ne déciderai plus rien. »',
              '« Si tu n’es pas content, fais l’exposé seul. »',
            ],
            0,
            'Awa reconnaît le ressenti, donne son point de vue avec calme et propose une solution.',
          ),
        },
        relierStep(
          7,
          'la technique du coussin',
          'Associe chaque phrase à son étape.',
          relier(
            `${C1}_p3_q7`,
            'Relie chaque phrase à son étape.',
            [
              ['« Merci pour ton retour. »', 'accueillir'],
              ['« Peux-tu me donner un exemple ? »', 'demander des précisions'],
              ['« Voici comment je l’ai vécu… »', 'donner son point de vue'],
              ['« Je ferai un point chaque matin. »', 's’engager'],
            ],
            'Répondre à la critique, plutôt que réagir à l’émotion, renforce la relation.',
          ),
        ),
      ],
    }),
  ],
};

export const DP_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_dev_perso',
  gradeLevel: 'lmd_srit_l2',
  order: 2,
  title: 'Chapitre 2 — Intelligence émotionnelle avancée',
  summary:
    'Gérer ses émotions en situation de stress (pleine conscience, respiration consciente, désamorçage émotionnel, pensées automatiques), puis développer l’empathie : écoute active, validation des émotions, adoption du point de vue de l’autre et mise à distance des préjugés.',
  contentVersion: 2,
  source: `${SOURCE}, module 2`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'Gérer ses émotions en situation de stress',
      summary: 'Comprendre le lien entre émotions et stress, pratiquer la pleine conscience et la respiration consciente, appliquer le désamorçage émotionnel (reconnaître, nommer, accepter) et remplacer les pensées automatiques négatives.',
      conceptExplanation:
        "Nos **émotions** influencent directement notre **perception du stress**. Les identifier et les gérer permet de répondre **calmement et de façon réfléchie** au lieu de réagir de manière **impulsive**. Exemple : face à une critique sévère, prendre un moment pour comprendre sa réaction avant de répondre évite d’aggraver la situation.\n\n" +
        "**La pleine conscience** (*mindfulness*) consiste à être **attentif à l’instant présent, sans jugement**. Exercice de **respiration consciente** : s’asseoir confortablement, fermer les yeux, suivre chaque inspiration et chaque expiration ; quand une pensée ou une émotion apparaît, la **laisser passer** sans s’y accrocher. On pratique **5 à 10 minutes par jour**, et quelques minutes suffisent avant une présentation pour apaiser l’esprit.\n\n" +
        "**Le désamorçage émotionnel** se fait en **trois étapes** :\n" +
        "• **reconnaître** l’émotion, sans chercher à la modifier : « je ressens quelque chose de fort » ;\n" +
        "• la **nommer** : colère, tristesse, angoisse, frustration… Le simple fait de **mettre un mot** sur l’émotion la rend **moins accablante** ;\n" +
        "• l’**accepter** sans jugement : c’est une réaction **naturelle** à la situation. L’acceptation **apaise** son intensité.\n\n" +
        "**Les pensées automatiques négatives** surgissent seules dans les moments de stress (« je vais échouer, tout le monde va me juger »). On apprend à les **repérer**, puis à les **remplacer** par une pensée **plus équilibrée** (« je me concentre sur ce que je sais faire »).\n\n" +
        "Pour que ces techniques deviennent des **réflexes**, on les pratique **aussi en dehors des crises** : une courte routine de respiration chaque matin, puis le désamorçage dès qu’une émotion intense apparaît.",
      keyRule:
        'Émotions et stress sont liés : on répond au lieu de réagir. Pleine conscience : attention au présent, sans jugement ; respiration consciente 5 à 10 min par jour. Désamorçage : reconnaître, nommer, accepter l’émotion. Pensées automatiques négatives : les repérer et les remplacer par des pensées équilibrées. Pratiquer aussi hors des crises.',
      workedExample: {
        title: 'Le matin d’un examen',
        statement:
          'Moussa arrive dans la salle d’examen de bases de données. Son cœur bat vite et il pense : « Je vais tout rater, je n’ai rien retenu. » Il lui reste cinq minutes avant la distribution des sujets. Que peut-il faire ?',
        methodSteps: [
          'Respiration consciente : deux à trois minutes à suivre son souffle, en laissant passer les pensées.',
          'Désamorçage : reconnaître (« quelque chose monte »), nommer (« c’est de l’anxiété »), accepter (« c’est normal avant un examen »).',
          'Remplacer la pensée automatique : « J’ai révisé les jointures et la normalisation ; je commence par ce que je maîtrise. »',
          'Puis lire calmement le sujet en entier avant d’écrire.',
        ],
        conclusion: 'L’émotion ne disparaît pas, mais elle ne pilote plus ; Moussa peut utiliser ce qu’il sait.',
        visualSchema: FIG.desamorcage,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Pleine conscience',
          stepTitle: 'Être présent, sans juger',
          paragraphText:
            '• Attention à l’instant présent.\n' +
            '• Observer ses pensées et ses émotions sans s’y accrocher.\n' +
            '• On évite les réactions impulsives.',
          exercise: qcm(
            `${C2}_p1_q1`,
            'Que signifie pratiquer la pleine conscience ?',
            [
              'Être attentif à l’instant présent, sans jugement',
              'Penser à tout ce qui pourrait mal se passer demain',
              'Supprimer toutes ses émotions',
              'Faire plusieurs tâches en même temps',
            ],
            0,
            'La pleine conscience est l’attention au moment présent, en observant pensées et émotions sans les juger.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Respiration',
          stepTitle: 'La respiration consciente',
          paragraphText:
            '• S’asseoir, fermer les yeux, suivre son souffle.\n' +
            '• Laisser passer les pensées qui arrivent.\n' +
            '• Quelques minutes par jour, et avant les moments stressants.',
          exercise: trou(
            `${C2}_p1_q2`,
            'Pendant la respiration consciente, quand une pensée apparaît, on la laisse ___ sans s’y attacher.',
            ['passer', 'grandir', 'dominer', 'revenir sans cesse'],
            0,
            'On observe la pensée puis on revient au souffle : on ne la combat pas et on ne la nourrit pas.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Désamorçage',
          stepTitle: 'Reconnaître, nommer, accepter',
          paragraphText:
            '• **Reconnaître** l’émotion.\n' +
            '• La **nommer** : colère, angoisse, tristesse…\n' +
            '• L’**accepter** : c’est une réaction naturelle.',
          visualSchema: FIG.desamorcage,
          exercise: qcm(
            `${C2}_p1_q3`,
            'Bloquée dans un embouteillage avant un entretien, Akissi se dit : « Ce que je ressens, c’est de la frustration et de l’angoisse. » Quelle étape du désamorçage émotionnel applique-t-elle ?',
            ['Nommer l’émotion', 'Accepter l’émotion', 'Ignorer l’émotion', 'Exprimer l’émotion à quelqu’un'],
            0,
            'Elle met des mots précis sur ce qu’elle ressent : c’est l’étape « nommer ».',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Pensées automatiques',
          stepTitle: 'Repérer, puis remplacer',
          paragraphText:
            '• Elles surgissent seules sous le stress.\n' +
            '• Souvent exagérées : « toujours », « tout le monde ».\n' +
            '• On les remplace par une pensée équilibrée.',
          visualSchema: FIG.automatiques,
          exercise: qcm(
            `${C2}_p1_q4`,
            'Devant un bug qu’il ne trouve pas depuis une heure, Hervé pense : « Je suis incapable, je ne serai jamais développeur. » Quelle pensée équilibrée peut la remplacer ?',
            [
              '« Ce bug est difficile ; je vais le découper en petites vérifications et demander de l’aide si besoin. »',
              '« Je suis le meilleur développeur, ce bug n’existe pas. »',
              '« Je devrais abandonner l’informatique. »',
              '« C’est la faute de l’ordinateur. »',
            ],
            0,
            'La pensée équilibrée reconnaît la difficulté et propose une action, sans exagérer ni nier.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Accepter',
          stepTitle: 'Accepter n’est pas se laisser aller',
          paragraphText:
            '• Accepter l’émotion n’est pas agir sous son effet.\n' +
            '• Lutter contre elle la renforce souvent.\n' +
            '• L’accepter l’apaise, puis on choisit sa réponse.',
          exercise: vraiFaux(
            `${C2}_p1_q5`,
            'Pour gérer une émotion forte, le mieux est de faire comme si elle n’existait pas.',
            false,
            'Nier l’émotion la renforce souvent ; la reconnaître, la nommer et l’accepter permet de l’apaiser.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Habitude',
          stepTitle: 'S’entraîner avant la crise',
          paragraphText:
            '• Une courte routine de respiration chaque matin.\n' +
            '• Le désamorçage dès qu’une émotion intense apparaît.\n' +
            '• La technique devient un réflexe.',
          exercise: qcm(
            `${C2}_p1_q6`,
            'Pourquoi conseille-t-on de pratiquer la respiration consciente même les jours sans stress ?',
            [
              'Pour qu’elle devienne un réflexe facile à mobiliser le jour où le stress arrive',
              'Parce qu’elle ne fonctionne pas en cas de stress',
              'Pour ne plus jamais ressentir d’émotions',
              'Parce qu’elle remplace le sommeil',
            ],
            0,
            'Une technique entraînée au calme se mobilise beaucoup plus facilement dans un moment difficile.',
          ),
        },
        relierStep(
          7,
          'la gestion des émotions',
          'Associe chaque technique à sa description.',
          relier(
            `${C2}_p1_q7`,
            'Relie chaque technique à sa description.',
            [
              ['Pleine conscience', 'attention au présent sans jugement'],
              ['Respiration consciente', 'suivre son souffle'],
              ['Désamorçage émotionnel', 'reconnaître, nommer, accepter'],
              ['Remplacer une pensée automatique', 'choisir une pensée équilibrée'],
            ],
            'Ces techniques permettent de répondre au stress avec lucidité.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'L’empathie et l’écoute active',
      summary: 'Définir l’empathie, la distinguer de la projection, et pratiquer l’écoute active en quatre gestes : écouter sans interrompre, poser des questions ouvertes, reformuler, encourager par le non verbal.',
      conceptExplanation:
        "**L’empathie** consiste à **se mettre à la place de l’autre** pour comprendre ce qu’il **ressent** ou **pense**, **sans jugement** et **sans projeter** ses propres émotions. Elle construit des relations fondées sur la **confiance** et le **respect mutuel**. Exemple : face à un collègue qui semble contrarié, au lieu de l’ignorer ou de supposer quoi que ce soit, on peut dire : « J’ai l’impression que tu es préoccupé. Si tu veux en parler, je suis là. » On montre de l’attention **sans intrusion**.\n\n" +
        "**L’écoute active** est la compétence de base de l’empathie : écouter l’autre **sans interruption ni jugement**, en étant **totalement concentré** sur ce qu’il dit et ressent. Elle se pratique en **quatre gestes** :\n" +
        "• **écouter sans interrompre**, sans préparer sa réponse pendant que l’autre parle ;\n" +
        "• poser des **questions ouvertes**, qui invitent à développer : « Comment te sens-tu face à cette situation ? », « Qu’est-ce qui est important pour toi ? » (une question **fermée** n’appelle que oui ou non) ;\n" +
        "• **reformuler** pour vérifier que l’on a compris : « Si je comprends bien, tu te sens dépassé par le nombre de tâches ? » ;\n" +
        "• **encourager par le non verbal** : hocher la tête, garder le contact visuel, une expression du visage attentive.\n\n" +
        "Le piège le plus courant est de **donner immédiatement des conseils** : la personne a souvent d’abord besoin d’être **entendue**.",
      keyRule:
        'Empathie : se mettre à la place de l’autre, sans jugement ni projection. Écoute active : écouter sans interrompre, poser des questions ouvertes, reformuler (« si je comprends bien… »), encourager par le non verbal. Ne pas se précipiter sur les conseils.',
      workedExample: {
        title: 'Un ami débordé',
        statement:
          'Kevin raconte à son ami Salif qu’entre son stage, ses cours du soir et son petit travail le week-end, il ne dort plus que cinq heures par nuit. Salif a envie de lui dire tout de suite : « Arrête ton petit travail ! » Comment pratiquer l’écoute active ?',
        methodSteps: [
          'Écouter jusqu’au bout, sans couper et sans préparer sa réponse.',
          'Poser une question ouverte : « Qu’est-ce qui est le plus difficile pour toi en ce moment ? »',
          'Reformuler : « Si je comprends bien, tu te sens épuisé parce que tu n’as plus aucun moment pour souffler ? »',
          'Montrer son attention : regard, hochements de tête ; puis, seulement si Kevin le souhaite, chercher des solutions avec lui.',
        ],
        conclusion: 'Kevin se sent compris avant de recevoir des conseils ; il sera plus ouvert pour chercher des solutions.',
        visualSchema: FIG.ecoute,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Empathie',
          stepTitle: 'Se mettre à la place de l’autre',
          paragraphText:
            '• Comprendre ce que l’autre ressent ou pense.\n' +
            '• Sans jugement.\n' +
            '• Sans projeter ses propres émotions.',
          exercise: qcm(
            `${C2}_p2_q1`,
            'Qu’est-ce que l’empathie ?',
            [
              'Se mettre à la place de l’autre pour comprendre ce qu’il ressent, sans le juger',
              'Penser que l’autre ressent exactement la même chose que soi',
              'Donner son avis sur tout ce que dit l’autre',
              'Être toujours d’accord avec tout le monde',
            ],
            0,
            'L’empathie comprend le ressenti de l’autre sans jugement ni projection de ses propres émotions.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Écoute active',
          stepTitle: 'Quatre gestes',
          paragraphText:
            '• Écouter sans interrompre.\n' +
            '• Questions ouvertes, reformulation.\n' +
            '• Encouragements non verbaux.',
          visualSchema: FIG.ecoute,
          exercise: qcm(
            `${C2}_p2_q2`,
            'Lequel de ces comportements fait partie de l’écoute active ?',
            [
              'Reformuler ce que l’autre a dit pour vérifier sa compréhension',
              'Regarder son téléphone pendant que l’autre parle',
              'Couper la parole pour raconter sa propre histoire',
              'Préparer sa réponse pendant que l’autre parle',
            ],
            0,
            'La reformulation montre que l’on a écouté et vérifie la compréhension.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Questions ouvertes',
          stepTitle: 'Inviter l’autre à développer',
          paragraphText:
            '• Question **ouverte** : comment, qu’est-ce que, pourquoi.\n' +
            '• Question **fermée** : réponse oui ou non.\n' +
            '• L’ouverte encourage à approfondir.',
          exercise: qcm(
            `${C2}_p2_q3`,
            'Laquelle de ces questions est une question ouverte ?',
            [
              '« Comment as-tu vécu cette réunion ? »',
              '« Tu étais à la réunion ? »',
              '« La réunion a duré une heure ? »',
              '« Tu es d’accord avec la décision ? »',
            ],
            0,
            'La question ouverte appelle une réponse développée ; les trois autres se contentent d’un oui ou d’un non.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Reformuler',
          stepTitle: '« Si je comprends bien… »',
          paragraphText:
            '• Redire avec ses mots ce que l’on a compris.\n' +
            '• Les faits ET le ressenti.\n' +
            '• Terminer par une vérification : « C’est bien ça ? »',
          exercise: trou(
            `${C2}_p2_q4`,
            '« Si je comprends bien, tu te sens frustré parce que ton travail n’a pas été cité ? » Cette phrase est une ___.',
            ['reformulation', 'critique', 'question fermée', 'interruption'],
            0,
            'Elle redit avec d’autres mots ce que l’autre a exprimé, pour vérifier la compréhension.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Conseils',
          stepTitle: 'Ne pas se précipiter sur les solutions',
          paragraphText:
            '• La personne veut souvent d’abord être entendue.\n' +
            '• Un conseil trop rapide coupe l’échange.\n' +
            '• Écouter, reformuler, puis proposer si elle le souhaite.',
          exercise: vraiFaux(
            `${C2}_p2_q5`,
            'Quand un ami raconte un problème, la meilleure preuve d’écoute est de lui donner immédiatement une solution avant qu’il ait fini.',
            false,
            'Couper pour conseiller empêche l’autre de s’exprimer ; l’écoute active laisse parler et reformule d’abord.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Non verbal',
          stepTitle: 'Montrer qu’on écoute',
          paragraphText:
            '• Hocher la tête.\n' +
            '• Garder un contact visuel bienveillant.\n' +
            '• Une posture tournée vers l’autre.',
          exercise: qcm(
            `${C2}_p2_q6`,
            'Pendant qu’une camarade explique ses difficultés, quel comportement non verbal montre une écoute active ?',
            [
              'La regarder et hocher la tête de temps en temps',
              'Soupirer et regarder l’heure',
              'Tourner le dos pour ranger ses affaires',
              'Taper un message sur son téléphone',
            ],
            0,
            'Le contact visuel et les hochements de tête encouragent l’autre à continuer.',
          ),
        },
        relierStep(
          7,
          'l’écoute active',
          'Associe chaque geste à son exemple.',
          relier(
            `${C2}_p2_q7`,
            'Relie chaque geste à son exemple.',
            [
              ['Écouter sans interrompre', 'laisser finir la phrase'],
              ['Question ouverte', '« Comment te sens-tu ? »'],
              ['Reformuler', '« Si je comprends bien… »'],
              ['Non verbal', 'hocher la tête'],
            ],
            'Ces quatre gestes montrent à l’autre qu’il est vraiment entendu.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Valider les émotions, adopter le point de vue de l’autre',
      summary: 'Valider les émotions d’autrui sans les minimiser, se placer du point de vue de l’autre, mettre ses préjugés de côté et intégrer l’empathie au quotidien.',
      conceptExplanation:
        "**Valider les émotions** de l’autre, c’est **reconnaître et accepter** ce qu’il ressent **sans le minimiser ni le critiquer**. La personne se sent **comprise et respectée**, et la confiance grandit. Trois règles :\n" +
        "• **écouter** l’émotion exprimée, même si on ne la comprend pas tout de suite ou si elle paraît exagérée ;\n" +
        "• **exprimer sa compréhension** : « Je comprends que tu sois déçu », « Ça a l’air vraiment difficile » ;\n" +
        "• **éviter les solutions immédiates** et les phrases qui minimisent (« Ce n’est rien, ça va aller ! ») : être présent et écouter est souvent plus utile.\n\n" +
        "Valider n’est **pas être d’accord** avec tout : c’est reconnaître que le **ressenti** est réel pour l’autre.\n\n" +
        "**Se mettre à la place de l’autre** : voir la situation **à travers ses yeux**, en tenant compte de son **vécu**, de ses **expériences** et de ses **valeurs**. On se demande : « Si j’étais à sa place, avec son histoire, comment réagirais-je ? » et l’on pose des questions : « Qu’est-ce qui te tient à cœur dans cette situation ? ». Un ami très inquiet pour l’argent a peut-être vécu des difficultés passées qui rendent ce sujet sensible.\n\n" +
        "**Mettre ses préjugés de côté** : prendre conscience des jugements qui surgissent (« il exagère ») et les remplacer par des pensées **neutres et ouvertes** (« je ne connais pas tous les aspects de son histoire »).\n\n" +
        "**Au quotidien**, on pratique chaque jour l’écoute active avec une personne de son entourage, en appliquant au moins une technique (reformuler, valider). L’empathie devient alors un **réflexe**.",
      keyRule:
        'Valider une émotion : la reconnaître sans la minimiser ni la critiquer (« je comprends que tu sois déçu »), sans solution immédiate ; valider n’est pas être d’accord. Point de vue de l’autre : son vécu, ses valeurs. Préjugés : les repérer et les remplacer par des pensées neutres. Pratiquer chaque jour.',
      workedExample: {
        title: 'Une camarade en larmes après un oral',
        statement:
          'Après sa soutenance, Grâce dit en pleurant : « J’ai tout raté, le jury m’a posé des questions auxquelles je n’ai pas su répondre. » Son camarade a envie de dire : « Mais non, arrête, tu as été géniale ! » Proposer une réponse qui valide son émotion.',
        methodSteps: [
          'Éviter de minimiser (« arrête, ce n’est rien ») : Grâce se sentirait incomprise.',
          'Valider : « Je comprends que tu sois bouleversée ; ne pas savoir répondre devant un jury, c’est vraiment déstabilisant. »',
          'Se placer de son point de vue : elle a beaucoup travaillé ; le sentiment d’échec est d’autant plus fort.',
          'Rester présent, écouter ; plus tard, si elle le souhaite, revenir sur ce qui s’est bien passé.',
        ],
        conclusion: 'Grâce se sent comprise ; elle pourra ensuite prendre du recul sur sa soutenance.',
        visualSchema: FIG.validation,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Validation',
          stepTitle: 'Reconnaître ce que l’autre ressent',
          paragraphText:
            '• Accepter l’émotion de l’autre.\n' +
            '• Sans la minimiser ni la critiquer.\n' +
            '• L’autre se sent compris et respecté.',
          visualSchema: FIG.validation,
          exercise: qcm(
            `${C2}_p3_q1`,
            'Un collègue dit : « Je suis épuisé, ce projet me met une pression énorme. » Quelle réponse valide son émotion ?',
            [
              '« Ça a l’air d’être beaucoup de pression, je comprends que ce soit épuisant. »',
              '« Tu exagères, ce n’est qu’un projet. »',
              '« Moi, j’ai encore plus de travail que toi. »',
              '« Ça va aller, n’en parlons plus. »',
            ],
            0,
            'La bonne réponse reconnaît la réalité du ressenti ; les autres le minimisent ou détournent la conversation.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Minimiser',
          stepTitle: 'Les phrases qui blessent sans le vouloir',
          paragraphText:
            '• « Ce n’est rien. » « Tu exagères. »\n' +
            '• « Ça va aller ! » dit trop vite.\n' +
            '• Elles nient le ressenti au lieu de le reconnaître.',
          exercise: trou(
            `${C2}_p3_q2`,
            'Dire « Ce n’est rien, tu exagères » à une personne triste revient à ___ son émotion.',
            ['minimiser', 'valider', 'reformuler', 'nommer'],
            0,
            'Ces phrases réduisent l’importance du ressenti : elles le minimisent.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Point de vue',
          stepTitle: 'Voir avec les yeux de l’autre',
          paragraphText:
            '• « Si j’étais à sa place, avec son histoire… »\n' +
            '• Tenir compte de son vécu et de ses valeurs.\n' +
            '• Poser des questions pour mieux comprendre.',
          exercise: qcm(
            `${C2}_p3_q3`,
            'Un ami refuse catégoriquement de prêter de l’argent, même une petite somme, et cela vous surprend. Quelle attitude empathique adopter ?',
            [
              'Se demander quelles expériences passées rendent ce sujet sensible pour lui, et l’interroger avec tact',
              'Conclure qu’il est avare',
              'Raconter à tout le monde qu’il ne veut jamais aider',
              'Insister jusqu’à ce qu’il cède',
            ],
            0,
            'Se placer de son point de vue, en tenant compte de son vécu, évite les jugements hâtifs.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Préjugés',
          stepTitle: 'Remplacer le jugement par l’ouverture',
          paragraphText:
            '• Repérer le jugement qui surgit : « il exagère ».\n' +
            '• Le remplacer : « je ne connais pas toute l’histoire ».\n' +
            '• Écouter sans a priori.',
          exercise: qcm(
            `${C2}_p3_q4`,
            'Une collègue se plaint de devoir travailler avec un client précis. Vous pensez aussitôt : « Elle exagère. » Quelle pensée permet de mettre ce préjugé de côté ?',
            [
              '« Je ne connais peut-être pas tous les détails de leur relation de travail. »',
              '« Elle se plaint toujours de tout. »',
              '« Ce client est parfait, c’est elle le problème. »',
              '« Cela ne me regarde pas, je ne l’écoute pas. »',
            ],
            0,
            'La pensée neutre et ouverte reconnaît qu’on ne sait pas tout, ce qui permet d’écouter vraiment.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Valider ≠ approuver',
          stepTitle: 'Comprendre sans forcément être d’accord',
          paragraphText:
            '• Valider : reconnaître que le ressenti est réel.\n' +
            '• Ce n’est pas approuver toutes ses actions.\n' +
            '• On peut valider la colère sans valider l’insulte.',
          exercise: vraiFaux(
            `${C2}_p3_q5`,
            'Valider l’émotion d’une personne, c’est forcément être d’accord avec tout ce qu’elle dit et fait.',
            false,
            'Valider, c’est reconnaître que le ressenti est réel pour elle ; on peut ne pas approuver son comportement.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Quotidien',
          stepTitle: 'Faire de l’empathie un réflexe',
          paragraphText:
            '• Chaque jour, écouter activement une personne.\n' +
            '• Appliquer au moins une technique : reformuler, valider.\n' +
            '• Même dans des échanges courts.',
          exercise: qcm(
            `${C2}_p3_q6`,
            'Comment l’empathie devient-elle un réflexe naturel ?',
            [
              'En pratiquant chaque jour l’écoute active et la validation, même dans des échanges courts',
              'En lisant une seule fois un livre sur l’empathie',
              'En évitant de parler aux autres',
              'En donnant toujours son avis le premier',
            ],
            0,
            'Comme toute compétence, l’empathie se renforce par la pratique régulière.',
          ),
        },
        relierStep(
          7,
          'l’empathie',
          'Associe chaque attitude à son exemple.',
          relier(
            `${C2}_p3_q7`,
            'Relie chaque attitude à son exemple.',
            [
              ['Valider une émotion', '« Je comprends que tu sois déçu. »'],
              ['Minimiser une émotion', '« Ce n’est rien, voyons. »'],
              ['Adopter le point de vue de l’autre', '« À sa place, je réagirais aussi. »'],
              ['Écarter un préjugé', '« Je ne connais pas toute l’histoire. »'],
            ],
            'Valider, comprendre et suspendre son jugement créent un climat de confiance.',
          ),
        ),
      ],
    }),
  ],
};
