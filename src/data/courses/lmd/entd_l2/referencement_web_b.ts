import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, echanges, etoile, param, plan, processus, pyramide } from './_figures';

const C3 = 'lmd_entd_l2_referencement_web_ch3';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
type Pt = [number, number];
const rect = (x1: number, y1: number, x2: number, y2: number): Pt[] => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
const FIG = {
  serp: plan('Les blocs d’une SERP moderne', 'La première position organique peut se retrouver sous une réponse générée, des annonces et une carte : on vise le bloc adapté à sa page.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 14,
    pas: 0,
    axes: false,
    hauteur: 330,
    zones: [
      { pts: rect(0.5, 12.9, 19.5, 13.8), color: 'slate' },
      { pts: rect(0.5, 10.7, 19.5, 12.5), color: 'violet' },
      { pts: rect(0.5, 8.9, 19.5, 10.3), color: 'orange' },
      { pts: rect(0.5, 6.3, 19.5, 8.5), color: 'green' },
      { pts: rect(0.5, 4.6, 19.5, 5.9), color: 'blue' },
      { pts: rect(0.5, 2.0, 19.5, 4.2), color: 'blue' },
      { pts: rect(0.5, 0.2, 19.5, 1.6), color: 'slate' },
    ],
    textes: [
      { at: [10, 13.15], text: 'requête de l’internaute', size: 10 },
      { at: [10, 11.4], text: 'Réponse générée par IA', color: 'violet', bold: true },
      { at: [10, 9.4], text: 'Annonce (SEA) : résultat sponsorisé', color: 'orange', bold: true },
      { at: [10, 7.2], text: 'Carte et fiches locales', color: 'green', bold: true },
      { at: [10, 5.05], text: 'Résultat organique', color: 'blue', bold: true },
      { at: [10, 3.3], text: 'Résultat organique + extrait enrichi', color: 'blue', bold: true },
      { at: [10, 2.45], text: 'étoiles, prix, questions fréquentes', color: 'blue', size: 10 },
      { at: [10, 0.7], text: 'Vidéos, images, actualités', bold: true },
    ],
  }),
  profondeur: plan('La profondeur de clic', 'On compte les clics depuis l’accueil ; les pages importantes doivent se trouver à trois clics au plus.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 10,
    pas: 0,
    axes: false,
    hauteur: 260,
    zones: [
      { pts: rect(0.1, 4.4, 4.3, 5.6), color: 'blue' },
      { pts: rect(5.3, 6.4, 9.5, 7.6), color: 'violet' },
      { pts: rect(5.3, 2.4, 9.5, 3.6), color: 'violet' },
      { pts: rect(10.5, 6.4, 14.7, 7.6), color: 'orange' },
      { pts: rect(10.5, 2.4, 14.7, 3.6), color: 'orange' },
      { pts: rect(15.7, 6.4, 19.9, 7.6), color: 'green' },
    ],
    segments: [
      { a: [4.3, 5.2], b: [5.3, 6.8], color: 'slate', arrow: true, width: 2 },
      { a: [4.3, 4.8], b: [5.3, 3.2], color: 'slate', arrow: true, width: 2 },
      { a: [9.5, 7], b: [10.5, 7], color: 'slate', arrow: true, width: 2 },
      { a: [9.5, 3], b: [10.5, 3], color: 'slate', arrow: true, width: 2 },
      { a: [14.7, 7], b: [15.7, 7], color: 'slate', arrow: true, width: 2 },
    ],
    textes: [
      { at: [2.2, 9.2], text: 'départ', bold: true },
      { at: [7.4, 9.2], text: '1 clic', bold: true },
      { at: [12.6, 9.2], text: '2 clics', bold: true },
      { at: [17.8, 9.2], text: '3 clics', bold: true },
      { at: [2.2, 4.8], text: 'Accueil', color: 'blue', bold: true, size: 10 },
      { at: [7.4, 6.8], text: 'Formations', color: 'violet', bold: true, size: 10 },
      { at: [7.4, 2.8], text: 'Blog', color: 'violet', bold: true, size: 10 },
      { at: [12.6, 6.8], text: 'Comptabilité', color: 'orange', bold: true, size: 10 },
      { at: [12.6, 2.8], text: 'Articles', color: 'orange', bold: true, size: 10 },
      { at: [17.8, 6.8], text: 'Programme', color: 'green', bold: true, size: 10 },
      { at: [10, 0.6], text: 'pages importantes : trois clics au plus', color: 'green', bold: true },
    ],
  }),
  url: chaines(
    'Une URL qui décrit la page',
    'Mots en minuscules séparés par des tirets, sans mots inutiles ni paramètres obscurs.',
    ['Adresse', 'Ce qu’on en comprend'],
    [
      ['domaine/blog/\nconseils-entretien-climatiseur', 'claire : le sujet de la page\net sa place dans le site'],
      ['domaine/index.php?\np=8841&cat=3', 'obscure : des paramètres\nsans signification'],
    ],
    ['slate', 'blue'],
  ),
  enTete: chaines(
    'L’en-tête : la carte d’identité de la page',
    'Ces balises du head ne s’affichent pas dans la page, mais le moteur les lit en premier.',
    ['Balise du head', 'Rôle'],
    [
      ['title', 'titre affiché dans les résultats ;\nunique et descriptif'],
      ['meta description', 'résumé qui donne envie de cliquer'],
      ['link canonical', 'URL officielle de la page'],
      ['meta robots', 'index ou noindex'],
    ],
    ['violet', 'blue'],
  ),
  corps: plan('Les trois zones du corps de la page', 'Le contenu propre à la page va dans main ; header et footer, répétés sur tout le site, pèsent peu pour le sujet de la page.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 12,
    pas: 0,
    axes: false,
    hauteur: 290,
    zones: [
      { pts: rect(0.5, 0.3, 19.5, 11.7), color: 'slate', opacity: 0.3 },
      { pts: rect(1, 9.6, 19, 11.2), color: 'slate' },
      { pts: rect(1, 3.4, 19, 9.0), color: 'blue' },
      { pts: rect(1, 0.8, 19, 2.8), color: 'slate' },
    ],
    textes: [
      { at: [10, 10.2], text: 'header : logo, menu de navigation', bold: true },
      { at: [10, 6.6], text: 'main : contenu principal et unique', color: 'blue', bold: true, size: 12 },
      { at: [10, 5.5], text: 'zone prioritaire pour le SEO', color: 'blue' },
      { at: [10, 1.95], text: 'footer : mentions légales, contact', bold: true },
      { at: [10, 1.1], text: 'répété sur tout le site : peu de poids', size: 10 },
    ],
  }),
  titres: plan('Le plan de la page : h1 à h6', 'Un seul h1 ; on descend d’un niveau à la fois, sans en sauter. La taille des caractères se règle en CSS.', {
    xMin: 0,
    xMax: 22,
    yMin: 0,
    yMax: 11,
    pas: 0,
    axes: false,
    hauteur: 280,
    zones: [
      { pts: rect(1, 9.6, 21, 10.8), color: 'violet' },
      { pts: rect(2.4, 8.0, 21, 9.2), color: 'blue' },
      { pts: rect(3.8, 6.6, 21, 7.6), color: 'green' },
      { pts: rect(3.8, 5.2, 21, 6.2), color: 'green' },
      { pts: rect(2.4, 3.6, 21, 4.8), color: 'blue' },
      { pts: rect(3.8, 2.2, 21, 3.2), color: 'green' },
    ],
    textes: [
      { at: [11, 9.95], text: 'h1 : titre principal (un seul par page)', color: 'violet', bold: true },
      { at: [11.7, 8.35], text: 'h2 : grande partie', color: 'blue', bold: true },
      { at: [12.4, 6.85], text: 'h3 : sous-partie', color: 'green' },
      { at: [12.4, 5.45], text: 'h3 : sous-partie', color: 'green' },
      { at: [11.7, 3.95], text: 'h2 : grande partie', color: 'blue', bold: true },
      { at: [12.4, 2.45], text: 'h3 : sous-partie', color: 'green' },
      { at: [11, 0.9], text: 'chaque niveau s’emboîte dans le précédent', size: 10 },
    ],
  }),
  imagesLiens: chaines(
    'Donner du contexte aux images et aux liens',
    'Le texte alternatif sert au moteur comme aux lecteurs d’écran ; l’intitulé d’un lien doit être explicite.',
    ['Balise', 'Rôle'],
    [
      ['img avec alt', 'texte alternatif :\nce que montre l’image'],
      ['a avec href', 'lien interne ou externe,\nintitulé explicite'],
      ['p, ul, strong', 'paragraphes, listes,\nmots mis en valeur'],
    ],
    ['violet', 'blue'],
  ),
  tableau: plan('Un tableau de données bien balisé', 'Chaque partie a sa balise ; les intitulés sont des th, plus explicites qu’un td mis en gras.', {
    xMin: 0.5,
    xMax: 19,
    yMin: 4.2,
    yMax: 11.8,
    pas: 0,
    axes: false,
    hauteur: 220,
    zones: [
      ...[1, 5.67, 10.33].map((x) => ({ pts: rect(x, 8.8, x + 4.67, 10.2), color: 'violet' as const })),
      ...[1, 5.67, 10.33].map((x) => ({ pts: rect(x, 7.4, x + 4.67, 8.8), color: 'blue' as const })),
      ...[1, 5.67, 10.33].map((x) => ({ pts: rect(x, 6.0, x + 4.67, 7.4), color: 'blue' as const })),
      ...[1, 5.67, 10.33].map((x) => ({ pts: rect(x, 4.6, x + 4.67, 6.0), color: 'green' as const })),
    ],
    textes: [
      { at: [8, 11.1], text: 'caption : titre du tableau', color: 'slate', bold: true },
      { at: [3.33, 9.3], text: 'th : Formation', color: 'violet', bold: true, size: 10 },
      { at: [8, 9.3], text: 'th : Durée', color: 'violet', bold: true, size: 10 },
      { at: [12.67, 9.3], text: 'th : Tarif', color: 'violet', bold: true, size: 10 },
      ...[7.9, 6.5].flatMap((y) => [3.33, 8, 12.67].map((x) => ({ at: [x, y] as Pt, text: 'td', color: 'blue' as const, size: 10 }))),
      { at: [3.33, 5.1], text: 'Total', color: 'green', bold: true, size: 10 },
      { at: [8, 5.1], text: 'td', color: 'green', size: 10 },
      { at: [12.67, 5.1], text: 'td', color: 'green', size: 10 },
      { at: [17.6, 9.3], text: 'thead', color: 'violet', bold: true },
      { at: [17.6, 7.2], text: 'tbody', color: 'blue', bold: true },
      { at: [17.6, 5.1], text: 'tfoot', color: 'green', bold: true },
    ],
  }),
  fusion: plan('Fusionner des cellules', 'Exemple de la carte : « Débutant », commun à deux modules, occupe deux lignes (rowspan = 2) ; « Contenu » couvre deux colonnes (colspan = 2).', {
    xMin: 0.5,
    xMax: 16.5,
    yMin: 3.4,
    yMax: 10,
    pas: 0,
    axes: false,
    hauteur: 210,
    zones: [
      { pts: rect(1, 7.6, 6, 9), color: 'violet' },
      { pts: rect(6, 7.6, 16, 9), color: 'violet' },
      { pts: rect(1, 4.8, 6, 7.6), color: 'orange' },
      { pts: rect(6, 6.2, 11, 7.6), color: 'blue' },
      { pts: rect(11, 6.2, 16, 7.6), color: 'blue' },
      { pts: rect(6, 4.8, 11, 6.2), color: 'blue' },
      { pts: rect(11, 4.8, 16, 6.2), color: 'blue' },
    ],
    textes: [
      { at: [3.5, 8.1], text: 'Niveau', color: 'violet', bold: true },
      { at: [11, 8.1], text: 'Contenu', color: 'violet', bold: true },
      { at: [3.5, 6.0], text: 'Débutant', color: 'orange', bold: true },
      { at: [8.5, 6.7], text: 'Module 1', color: 'blue', size: 10 },
      { at: [13.5, 6.7], text: 'en ligne', color: 'blue', size: 10 },
      { at: [8.5, 5.3], text: 'Module 2', color: 'blue', size: 10 },
      { at: [13.5, 5.3], text: 'en salle', color: 'blue', size: 10 },
      { at: [11, 9.4], text: 'colspan = 2', color: 'violet', bold: true },
      { at: [3.5, 4.1], text: 'rowspan = 2', color: 'orange', bold: true },
    ],
  }),
  onPage: pyramide('Les six règles du SEO on-page', 'Chaque page se règle point par point.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Title unique et descriptif', color: 'violet' },
      { badge: '2', title: 'Hiérarchie h1 à h6 cohérente', color: 'blue' },
      { badge: '3', title: 'Contenu utile et bien structuré', color: 'green' },
      { badge: '4', title: 'Liens internes explicites', color: 'orange' },
      { badge: '5', title: 'Images décrites et compressées', color: 'slate' },
      { badge: '6', title: 'Attributs alt, médias en contexte', color: 'blue' },
    ],
  }),
  editorial: processus('La démarche du SEO éditorial', 'On part du besoin réel de l’utilisateur, jusqu’à la mise à jour des contenus importants.', {
    direction: 'vertical',
    steps: [
      { label: 'Identifier le besoin derrière la requête', kind: 'start', color: 'blue' },
      { label: 'Répondre à la question ou permettre la tâche', kind: 'process', color: 'blue' },
      { label: 'Organiser selon le parcours', sublabel: 'découvrir, comparer, décider', kind: 'process', color: 'violet' },
      { label: 'Prouver', sublabel: 'exemples, chiffres, témoignages, limites de l’offre', kind: 'process', color: 'orange' },
      { label: 'Mettre à jour les contenus importants', kind: 'end', color: 'green' },
    ],
  }),
  requetes: chaines(
    'Une requête, un type de contenu',
    'Exemple de la carte : la même entreprise de climatisation produit trois contenus différents.',
    ['Requête', 'Intention', 'Contenu'],
    [
      ['« comment entretenir\nun climatiseur »', 'informationnelle', 'guide\npas à pas'],
      ['« meilleur climatiseur\nbasse consommation »', 'commerciale', 'comparatif\nhonnête'],
      ['« acheter climatiseur\n12 000 BTU »', 'transactionnelle', 'fiche produit,\nprix, achat'],
    ],
    ['slate', 'violet', 'green'],
  ),
  codes: chaines(
    'Les principaux codes HTTP',
    'Le serveur répond à chaque demande par un code : 2xx tout va bien, 3xx redirection, 4xx page absente, 5xx problème du serveur.',
    ['Code', 'Signification'],
    [
      ['200', 'la page existe et s’affiche'],
      ['301 / 302', 'redirection permanente / temporaire'],
      ['404 / 410', 'introuvable / supprimée définitivement'],
      ['500 / 503', 'erreur du serveur / maintenance'],
    ],
    ['slate', 'blue'],
  ),
  redirections: echanges('301 ou 302 ?', 'À éviter : les chaînes de redirections (A vers B vers C) et les boucles.', [
    { titre: '301 : déménagement définitif', gauche: 'Ancienne\nURL', droite: 'Nouvelle\nURL', aller: 'signaux transmis', couleurs: ['slate', 'green'] },
    { titre: '302 : changement provisoire', gauche: 'Page\nen travaux', droite: 'Page\ntemporaire', aller: 'retour prévu', couleurs: ['slate', 'orange'] },
  ]),
  audit: processus('Avant tout audit : deux questions', 'Crawlabilité d’abord, indexabilité ensuite ; les variantes avec paramètres renvoient par canonical vers la version de référence.', {
    direction: 'vertical',
    steps: [
      { label: 'Une page du site', kind: 'start', color: 'slate' },
      { label: 'Les robots peuvent-ils y accéder ?', kind: 'decision', color: 'blue', branchLabel: 'Non', branchTarget: 'corriger robots.txt, liens ou serveur' },
      { label: 'Peut-elle être indexée ?', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'noindex, canonique vers une autre page ou contenu illisible' },
      { label: 'Page indexable', kind: 'end', color: 'green' },
    ],
  }),
  schema: chaines(
    'Des données structurées pour décrire des entités',
    'Vocabulaire Schema.org, souvent écrit en JSON-LD ; on décrit fidèlement ce qui est visible, sans garantie d’extrait enrichi.',
    ['Entité', 'Propriétés décrites'],
    [
      ['Recette', 'temps de cuisson, note'],
      ['Entreprise locale', 'adresse, horaires'],
      ['Événement', 'date, lieu'],
    ],
    ['violet', 'blue'],
  ),
  local: etoile(
    'Le SEO local',
    'À éviter : des dizaines de pages identiques où seul le nom de la ville change.',
    'SEO\nlocal',
    [
      { label: 'Nom, adresse, téléphone\nidentiques partout', color: 'blue' },
      { label: 'Fiche d’établissement\ncomplète', color: 'green' },
      { label: 'Avis suivis\net réponses', color: 'orange' },
      { label: 'Pages des zones\nréellement desservies', color: 'violet' },
    ],
    'green',
  ),
  hreflang: echanges('Relier les versions linguistiques', 'Chaque version renvoie vers les autres, de façon réciproque ; chaque internaute voit la version dans sa langue.', [
    { titre: 'Deux versions d’une même page', gauche: 'Version\nfrançaise', droite: 'Version\nanglaise', aller: 'hreflang « en »', retour: 'hreflang « fr »', couleurs: ['blue', 'violet'] },
  ]),
  volume: plan('Volume ou valeur commerciale ?', 'Le volume dit combien de personnes cherchent ; la valeur commerciale dit si ces recherches produisent des conversions rentables.', {
    xMin: 0,
    xMax: 10,
    yMin: 0,
    yMax: 10,
    pas: 0,
    xLabel: 'volume',
    yLabel: 'valeur commerciale',
    hauteur: 280,
    points: [
      { at: [8, 2], color: 'orange', r: 7 },
      { at: [2, 8], color: 'green', r: 7 },
    ],
    textes: [
      { at: [7.2, 3.5], text: 'vague, très recherchée', color: 'orange', bold: true },
      { at: [7.2, 2.8], text: 'rapporte peu', color: 'orange' },
      { at: [5.4, 8.3], text: 'rare et précise', color: 'green', bold: true },
      { at: [5.4, 7.6], text: 'convertit beaucoup', color: 'green' },
    ],
  }),
  campagne: processus('Les six éléments d’une campagne SEA', 'De l’objectif jusqu’à l’action attendue sur la landing page.', {
    direction: 'vertical',
    steps: [
      { label: 'Objectif', sublabel: 'ce que l’on veut obtenir', kind: 'start', color: 'blue' },
      { label: 'Mots-clés', sublabel: 'les recherches visées', kind: 'process', color: 'blue' },
      { label: 'Annonce', sublabel: 'le message affiché', kind: 'process', color: 'violet' },
      { label: 'Budget', kind: 'process', color: 'orange' },
      { label: 'Landing page', sublabel: 'la page qui reçoit le clic', kind: 'process', color: 'violet' },
      { label: 'Conversion', sublabel: 'devis, inscription, achat', kind: 'end', color: 'green' },
    ],
  }),
  couts: pyramide('Trois modèles de coût', 'Chaque modèle divise le coût de la campagne par une quantité différente.', {
    style: 'stack',
    layers: [
      { badge: 'CPC', title: 'Coût par clic', subtitle: 'coût ÷ nombre de clics', color: 'blue' },
      { badge: 'CPM', title: 'Coût pour mille impressions', subtitle: 'coût ÷ impressions × 1 000', color: 'violet' },
      { badge: 'CPA', title: 'Coût par action', subtitle: 'coût ÷ nombre d’actions obtenues', color: 'orange' },
    ],
  }),
  seoSea: pyramide('SEO et SEA : quatre différences', 'Le SEA achète une visibilité immédiate ; le SEO construit une visibilité durable.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Coût', subtitle: 'SEO : pas de paiement au clic · SEA : payant', color: 'orange' },
      { badge: '2', title: 'Horizon', subtitle: 'SEO : long terme · SEA : court terme', color: 'blue' },
      { badge: '3', title: 'Durée', subtitle: 'SEO : durable · SEA : s’arrête avec le budget', color: 'violet' },
      { badge: '4', title: 'Apport', subtitle: 'SEO : crédibilité · SEA : visibilité immédiate', color: 'green' },
    ],
  }),
  combiner: plan('SEA pour démarrer, SEO pour durer', 'Allure générale : le SEA apporte des visites dès le lancement et s’arrête avec le budget ; le SEO monte lentement puis s’installe.', {
    xMin: 0,
    xMax: 12,
    yMin: 0,
    yMax: 8,
    pas: 0,
    xLabel: 'temps',
    yLabel: 'visites',
    hauteur: 260,
    courbes: [
      { pts: [[0, 0], [0.6, 5], [6, 5], [6.4, 0.25], [12, 0.25]], color: 'orange', width: 3 },
      { pts: param((t) => t, (t) => 6 / (1 + Math.exp(-(t - 6) * 0.9)), 0, 12, 60), color: 'green', width: 3 },
    ],
    textes: [
      { at: [3.2, 5.6], text: 'SEA : visites immédiates', color: 'orange', bold: true },
      { at: [7.9, 1.0], text: 'fin du budget', color: 'orange' },
      { at: [9.2, 6.8], text: 'SEO : lent puis durable', color: 'green', bold: true },
    ],
  }),
};

// ==========================================================================
// CHAPITRE 3 : SEO TECHNIQUE, ÉDITORIAL ET MARKETING (avec le HTML pour le SEO)
// ==========================================================================
export const REFERENCEMENT_WEB_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_referencement_web',
  gradeLevel: 'lmd_entd_l2',
  order: 3,
  title: 'Chapitre 3 — SEO technique, éditorial et marketing',
  summary:
    "Lire une page de résultats (SERP), organiser l’architecture d’un site, coder le HTML pour le SEO (en-tête, corps, tableaux), écrire selon l’intention de recherche, maîtriser le SEO technique (codes HTTP, redirections, canoniques, données structurées), le SEO local et international, puis la planification des mots-clés et le SEA.",
  contentVersion: 2,
  source: 'ENTD L2 — Référencement Web, partie 3, et fiche « Comprendre le HTML pour le SEO »',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'La page de résultats (SERP) et l’architecture de l’information',
      summary:
        "Connaître les éléments d’une SERP moderne et les règles d’une architecture de site claire : hiérarchie, catégories, URL, navigation et profondeur de clic.",
      conceptExplanation:
        "La SERP (Search Engine Results Page) est la page de résultats affichée par un moteur. Une SERP moderne mélange plusieurs blocs : les résultats organiques (naturels), les annonces publicitaires (SEA), les extraits enrichis issus des données structurées (étoiles d’avis, prix, questions fréquentes), des modules spécialisés (cartes et fiches locales, vidéos, images, actualités) et des réponses ou fonctionnalités générées par IA. Être « premier » ne veut donc plus dire grand-chose : il faut savoir dans quel bloc on veut apparaître.\n\n" +
        "L’architecture de l’information est l’organisation des contenus d’un site. Elle repose sur une hiérarchie claire (de l’accueil aux catégories puis aux pages détaillées), des catégories cohérentes (chaque page a une place logique), des URL compréhensibles qui reflètent cette hiérarchie (par exemple domaine/formations/comptabilite), une navigation accessible (menus lisibles, fil d’Ariane, liens explicites) et une profondeur de clic maîtrisée : le nombre de clics nécessaires depuis la page d’accueil pour atteindre une page. Une page importante enfouie à six ou sept clics est moins explorée par les robots et moins trouvée par les visiteurs ; on vise en général trois clics au plus pour les pages clés.",
      keyRule:
        "Une SERP contient bien plus que dix liens bleus ; et un site bien référencé a une hiérarchie claire, des URL lisibles et des pages clés à peu de clics de l’accueil.",
      workedExample: {
        title: 'Réduire la profondeur de clic',
        statement:
          "Sur le site d’un centre de formation, la page « Formation en comptabilité » n’est accessible qu’ainsi : Accueil → À propos → Nos activités → Pédagogie → Programmes → Archives → Comptabilité. Quelle est sa profondeur de clic et comment l’améliorer ?",
        methodSteps: [
          "On compte les clics depuis l’accueil : À propos (1), Nos activités (2), Pédagogie (3), Programmes (4), Archives (5), Comptabilité (6). Profondeur : 6 clics.",
          "On crée une catégorie logique « Formations » dans le menu principal : Accueil → Formations → Comptabilité, soit 2 clics.",
          "On adapte l’URL : domaine/formations/comptabilite, et on ajoute un fil d’Ariane.",
        ],
        conclusion:
          "La page passe de 6 à 2 clics : elle est mieux explorée par les robots et plus facile à trouver pour les visiteurs.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'SERP',
          stepTheme: 'La page de résultats',
          stepTitle: 'Lire une SERP moderne',
          paragraphText:
            "La SERP (Search Engine Results Page) est la page de résultats d’un moteur. Elle contient plusieurs blocs :\n" +
            "• **Résultats organiques** (naturels).\n" +
            "• **Annonces publicitaires** (SEA).\n" +
            "• **Extraits enrichis** grâce aux données structurées (étoiles, prix, questions fréquentes).\n" +
            "• **Modules** : cartes et fiches locales, vidéos, images, actualités.\n" +
            "• **Réponses générées par IA**.",
          visualSchema: FIG.serp,
          exercise: qcm(
            `${C3}_p1_q1`,
            "Sous un résultat de recette, on voit une note de 4,5 étoiles et le temps de préparation. Comment appelle-t-on ce type de résultat ?",
            ['Une annonce publicitaire', 'Un extrait enrichi', 'Une page orpheline', 'Un sitemap'],
            1,
            "Les étoiles, le prix ou le temps de préparation affichés sous un résultat sont des extraits enrichis, permis par les données structurées.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: '« Être premier »',
          stepTitle: 'Comprendre qu’il n’y a plus une seule « première place »',
          paragraphText:
            "Sur une SERP moderne, la première position organique peut être placée sous des annonces, une carte et une réponse générée.\n" +
            "• **Conséquence** : viser le bon bloc (fiche locale pour un commerce, vidéo pour un tutoriel, extrait enrichi pour une recette).\n" +
            "• **Et** : mesurer les clics réels, pas seulement la position.",
          exercise: vraiFaux(
            `${C3}_p1_q2`,
            "Vrai ou faux : sur une page de résultats moderne, le premier résultat organique est toujours la première chose que voit l’internaute.",
            false,
            "Annonces, cartes locales, modules vidéo ou réponses générées par IA peuvent apparaître au-dessus du premier résultat organique.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Architecture',
          stepTheme: 'Hiérarchie et catégories',
          stepTitle: 'Organiser l’architecture de l’information',
          paragraphText:
            "L’architecture de l’information organise les contenus du site.\n" +
            "• **Hiérarchie claire** : accueil → catégories → pages détaillées.\n" +
            "• **Catégories cohérentes** : chaque page a une place logique.\n" +
            "• **URL compréhensibles** qui reflètent la hiérarchie (domaine/formations/comptabilite).\n" +
            "• **Navigation accessible** : menus lisibles, fil d’Ariane, liens explicites.",
          exercise: trou(
            `${C3}_p1_q3`,
            "Le petit chemin « Accueil › Formations › Comptabilité » affiché en haut d’une page s’appelle le fil d’___.",
            ['Ariane', 'actualité', 'attente', 'accueil'],
            0,
            "Le fil d’Ariane montre la position de la page dans la hiérarchie du site et aide la navigation comme la compréhension par les moteurs.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Profondeur',
          stepTheme: 'Compter les clics',
          stepTitle: 'Mesurer la profondeur de clic',
          paragraphText:
            "La profondeur de clic est le nombre de clics nécessaires depuis la page d’accueil pour atteindre une page.\n" +
            "• **Méthode** : partir de l’accueil et compter chaque clic jusqu’à la page.\n" +
            "• **Repère** : viser trois clics au plus pour les pages importantes.\n" +
            "• **Pourquoi** : une page enfouie est moins explorée par les robots et moins trouvée par les visiteurs.",
          visualSchema: FIG.profondeur,
          exercise: qcm(
            `${C3}_p1_q4`,
            "Pour atteindre la fiche d’un produit, il faut cliquer sur : Boutique, puis Électroménager, puis Réfrigérateurs, puis le produit. Quelle est la profondeur de clic de cette fiche ?",
            ['2', '3', '4', '5'],
            2,
            "Depuis l’accueil : Boutique (1), Électroménager (2), Réfrigérateurs (3), produit (4). La fiche est à 4 clics.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'URL',
          stepTheme: 'Des adresses qui parlent',
          stepTitle: 'Construire des URL compréhensibles',
          paragraphText:
            "L’URL doit décrire la page et refléter sa place dans le site.\n" +
            "• **Bonne URL** : domaine/blog/conseils-entretien-climatiseur.\n" +
            "• **Mauvaise URL** : domaine/index.php?p=8841&cat=3.\n" +
            "• **Règles** : mots en minuscules séparés par des tirets, pas de mots inutiles, pas de paramètres obscurs.",
          visualSchema: FIG.url,
          exercise: qcm(
            `${C3}_p1_q5`,
            "Quelle URL respecte le mieux une architecture claire pour une page sur les formations en marketing ?",
            [
              "domaine/formations/marketing-digital",
              "domaine/page.php?id=5521",
              "domaine/a/b/c/d/e/f/marketing",
              "domaine/FORMATION_Marketing_FINAL",
            ],
            0,
            "« formations/marketing-digital » est lisible, reflète la catégorie et la page, et reste courte.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Navigation',
          stepTheme: 'Menus et liens internes',
          stepTitle: 'Rendre la navigation accessible',
          paragraphText:
            "La navigation sert à la fois les visiteurs et les robots.\n" +
            "• **Menu principal** limité aux grandes catégories.\n" +
            "• **Liens internes** explicites entre pages liées (un article renvoie vers la formation correspondante).\n" +
            "• **Page orpheline** : page qui ne reçoit aucun lien interne ; elle est mal découverte et doit être reliée au reste du site.",
          exercise: trou(
            `${C3}_p1_q6`,
            "Une page qui ne reçoit aucun lien depuis les autres pages du site est une page ___.",
            ['orpheline', 'canonique', 'enrichie', 'sponsorisée'],
            0,
            "Une page orpheline n’est reliée à aucune autre : les robots et les visiteurs la trouvent difficilement.",
          ),
        },
        relierStep(
          7,
          'la SERP et l’architecture',
          "Chaque notion décrit un aspect de la visibilité.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C3}_p1_relier`,
            "SERP et architecture : relie chaque notion à sa définition.",
            [
              ['SERP', 'Page de résultats d’un moteur'],
              ['Extrait enrichi', 'Résultat avec étoiles, prix ou FAQ'],
              ['Profondeur de clic', 'Clics nécessaires depuis l’accueil'],
              ['Page orpheline', 'Page sans aucun lien interne entrant'],
            ],
            "La SERP est la page de résultats ; l’extrait enrichi y ajoute des informations ; la profondeur de clic mesure l’éloignement d’une page ; la page orpheline n’est reliée à rien.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'Le HTML lu par les moteurs : l’en-tête et le corps de la page',
      summary:
        "Savoir comment un moteur lit une page, le rôle des éléments de l’en-tête (title, meta description, canonical, meta robots) et des zones du corps (header, nav, main, titres h1 à h6, paragraphes, images avec alt, liens, footer).",
      conceptExplanation:
        "Un moteur comme Google ne « voit » pas d’abord le design (couleurs, mise en page en CSS) : il lit le code source HTML. Les balises jouent pour lui le rôle d’un surligneur sémantique : elles indiquent où se trouve l’information importante (titre principal ou simple paragraphe), séparent le contenu utile de la navigation et du pied de page, et donnent du contexte aux éléments non textuels (images, tableaux de données).\n\n" +
        "Une page HTML a deux grandes parties. L’en-tête (balise head), la « carte d’identité » de la page, ne s’affiche pas dans le corps mais s’adresse aux navigateurs et aux robots. On y trouve : la balise title, titre de la page affiché dans les résultats, critère HTML le plus fort pour le SEO, unique et descriptive pour chaque page ; la balise meta description, résumé qui donne envie de cliquer et améliore le taux de clics (le moteur peut choisir un autre extrait) ; le lien canonical (balise link avec rel canonical), qui indique l’URL officielle pour éviter le contenu dupliqué ; la balise meta robots, qui autorise ou interdit l’indexation (valeurs index ou noindex).\n\n" +
        "Le corps (balise body) est ce que l’internaute lit. On le découpe en zones sémantiques : header, l’en-tête du site (logo, menu nav) — le moteur sait que ces liens servent à naviguer, pas à définir le sujet de la page ; main, le contenu principal et unique de la page, zone prioritaire pour le SEO ; les titres h1 à h6, qui forment le plan de la page, avec un seul h1 par page ; les paragraphes p, les listes ul et la mise en valeur strong ; les images img avec leur attribut alt, qui permet au moteur de comprendre l’image ; les liens a avec leur adresse href, internes ou externes ; footer, le pied de page (mentions légales, contact, liens secondaires), auquel le moteur accorde moins de poids car son contenu est répété sur tout le site.",
      keyRule:
        "Le moteur lit le code : dans l’en-tête, une balise title unique et forte, une meta description engageante, une URL canonique ; dans le corps, un seul h1, le contenu principal dans main et des images décrites par alt.",
      workedExample: {
        title: 'Corriger l’en-tête et le corps d’une page',
        statement:
          "La page « Tarifs » d’une salle de sport a pour balise title « Accueil », pas de meta description, trois titres h1, tout son texte placé dans le footer et des photos sans attribut alt. Que corriger ?",
        methodSteps: [
          "Title : remplacer « Accueil » par un titre unique et descriptif, par exemple « Tarifs et abonnements — Salle de sport Forme+ ».",
          "Meta description : rédiger un résumé qui donne envie de cliquer (formules, prix de départ, essai gratuit).",
          "Titres : garder un seul h1 (« Nos tarifs »), passer les deux autres en h2.",
          "Contenu : déplacer le texte des tarifs dans la zone main ; le footer ne garde que contact et mentions légales.",
          "Images : ajouter un attribut alt descriptif (« salle de musculation équipée de tapis de course »).",
        ],
        conclusion:
          "Après correction, le moteur sait de quoi parle la page, où est son contenu principal et ce que montrent les images.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Principe',
          stepTheme: 'Le code avant le design',
          stepTitle: 'Comprendre comment un moteur lit une page',
          paragraphText:
            "Le moteur lit d’abord le code source HTML, pas les couleurs ni la mise en page.\n" +
            "• **Les balises sont un surligneur sémantique** : elles montrent où est l’information importante.\n" +
            "• **Elles séparent** le contenu utile de la navigation et du pied de page.\n" +
            "• **Elles donnent du contexte** aux images et aux tableaux de données.",
          exercise: vraiFaux(
            `${C3}_p2_q1`,
            "Vrai ou faux : pour comprendre une page, un moteur de recherche s’appuie d’abord sur son code HTML plutôt que sur ses couleurs et sa mise en page.",
            true,
            "Le robot lit le code source ; les balises lui indiquent la structure et l’importance des informations, le design vient ensuite.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'En-tête',
          stepTheme: 'Title et meta description',
          stepTitle: 'Rédiger la balise title et la meta description',
          paragraphText:
            "L’en-tête (balise head) est la carte d’identité de la page.\n" +
            "• **Balise title** : titre affiché dans les résultats ; critère HTML le plus fort pour le SEO ; unique et descriptif pour chaque page.\n" +
            "• **Meta description** : résumé qui donne envie de cliquer ; elle améliore le taux de clics, même si le moteur peut choisir un autre extrait.",
          exercise: qcm(
            `${C3}_p2_q2`,
            "Quel élément HTML est présenté comme le critère le plus fort pour le SEO et s’affiche comme titre dans les résultats de recherche ?",
            ['La balise title', 'Le footer', 'La balise strong', 'L’attribut href'],
            0,
            "La balise title, placée dans l’en-tête, donne le titre affiché dans la SERP : c’est le critère HTML le plus fort pour le SEO.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'En-tête',
          stepTheme: 'Canonical et meta robots',
          stepTitle: 'Utiliser le lien canonical et la meta robots',
          paragraphText:
            "Deux réglages de l’en-tête parlent directement aux robots.\n" +
            "• **Lien canonical** : indique l’URL officielle de la page, pour éviter le contenu dupliqué (une même fiche produit accessible par plusieurs adresses).\n" +
            "• **Meta robots** : autorise ou interdit l’indexation, avec les valeurs index ou noindex.\n" +
            "Exemple : une page de remerciement après commande peut être en noindex, car elle n’a aucun intérêt dans les résultats.",
          visualSchema: FIG.enTete,
          exercise: trou(
            `${C3}_p2_q3`,
            "Pour demander qu’une page ne soit pas indexée, on place dans sa balise meta robots la valeur ___.",
            ['noindex', 'canonical', 'alt', 'href'],
            0,
            "La meta robots accepte index (indexer) ou noindex (ne pas indexer) ; canonical sert à désigner l’URL officielle.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Corps',
          stepTheme: 'header, main, footer',
          stepTitle: 'Découper le corps en zones sémantiques',
          paragraphText:
            "Le corps (balise body) se découpe en zones que le moteur reconnaît.\n" +
            "• **header** : en-tête du site (logo, menu nav) ; ces liens servent à naviguer, pas à définir le sujet de la page.\n" +
            "• **main** : contenu principal et unique de la page, zone prioritaire pour le SEO.\n" +
            "• **footer** : pied de page (mentions légales, contact, liens secondaires) ; moins de poids SEO, car il est répété sur tout le site.",
          visualSchema: FIG.corps,
          exercise: qcm(
            `${C3}_p2_q4`,
            "Une entreprise place la description détaillée de son service uniquement dans le pied de page de chaque page. Pourquoi est-ce une mauvaise idée pour le SEO ?",
            [
              "Parce que le pied de page est interdit par le W3C",
              "Parce que le moteur accorde moins de poids au footer, répété sur tout le site ; le contenu principal doit être dans main",
              "Parce que le footer empêche l’affichage de la page",
              "Ce n’est pas une mauvaise idée : le footer est la zone prioritaire",
            ],
            1,
            "Le footer, répété partout, pèse peu ; le contenu propre à chaque page doit se trouver dans la zone main, prioritaire pour le SEO.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Titres',
          stepTheme: 'Un seul h1',
          stepTitle: 'Construire le plan avec h1 à h6',
          paragraphText:
            "Les titres h1 à h6 forment le plan de la page.\n" +
            "• **Un seul h1** par page : le titre principal.\n" +
            "• **h2** pour les grandes parties, **h3** pour les sous-parties, et ainsi de suite, sans sauter de niveau.\n" +
            "• **Piège** : utiliser un titre h1 juste pour écrire en gros ; la taille se règle en CSS, le niveau de titre exprime la structure.",
          visualSchema: FIG.titres,
          exercise: vraiFaux(
            `${C3}_p2_q5`,
            "Vrai ou faux : pour bien référencer une page, il est conseillé d’y mettre plusieurs titres h1 afin d’insister sur les mots importants.",
            false,
            "La règle est d’un seul h1 par page ; les parties se balisent en h2, h3… La taille d’affichage se règle en CSS, pas par le niveau de titre.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Corps',
          stepTheme: 'Images, liens, mise en valeur',
          stepTitle: 'Décrire les images et les liens',
          paragraphText:
            "Les éléments non textuels et les liens ont besoin de contexte.\n" +
            "• **img avec attribut alt** : le texte alternatif permet au moteur (et aux lecteurs d’écran) de comprendre l’image.\n" +
            "• **a avec href** : liens internes et externes ; l’intitulé du lien doit être explicite.\n" +
            "• **p, ul, strong** : paragraphes, listes à puces et mots-clés mis en valeur.",
          visualSchema: FIG.imagesLiens,
          exercise: trou(
            `${C3}_p2_q6`,
            "L’attribut qui décrit le contenu d’une image pour les moteurs et les lecteurs d’écran s’appelle ___.",
            ['alt', 'href', 'title', 'rel'],
            0,
            "L’attribut alt de la balise img contient le texte alternatif de l’image ; href, lui, donne l’adresse d’un lien.",
          ),
        },
        relierStep(
          7,
          'les balises HTML du SEO',
          "Chaque balise a un rôle précis pour le moteur.\nAvant de continuer, vérifie que tu sais relier chaque élément à son rôle, de tête.",
          relier(
            `${C3}_p2_relier`,
            "HTML et SEO : relie chaque élément à son rôle.",
            [
              ['title', 'Titre affiché dans les résultats'],
              ['meta description', 'Résumé qui donne envie de cliquer'],
              ['main', 'Contenu principal de la page'],
              ['alt', 'Texte alternatif d’une image'],
            ],
            "title donne le titre dans la SERP, meta description le résumé, main délimite le contenu principal et alt décrit l’image.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Les tableaux HTML, le SEO on-page et le SEO éditorial',
      summary:
        "Coder un tableau de données lisible par les moteurs (caption, thead, tbody, tfoot, th, colspan, rowspan), appliquer les règles on-page et écrire selon l’intention de recherche.",
      conceptExplanation:
        "Les moteurs apprécient les tableaux bien codés, car ils permettent d’extraire des données structurées. Règles d’or : ne jamais utiliser un tableau pour la mise en page (il est réservé aux données comparatives ou chiffrées) ; donner un titre au tableau avec la balise caption ; séparer l’en-tête, les données et le total avec thead, tbody et tfoot ; utiliser th (table header) pour les intitulés de colonnes ou de lignes, bien plus explicite qu’une cellule td mise en gras ; fusionner des cellules avec colspan (fusion de plusieurs colonnes, par exemple une catégorie qui regroupe deux sous-colonnes) et rowspan (fusion de plusieurs lignes, par exemple un niveau commun à deux modules), ce qui conserve la logique de lecture du robot. Exemple : une grille de tarifs de formation a pour titre « Grille tarifaire des formations » (caption), des intitulés Niveau, Module, Durée, Tarif (th), un niveau « Débutant » fusionné sur deux lignes (rowspan égal à 2) et une ligne de total dans tfoot.\n\n" +
        "Le SEO on-page rassemble les optimisations de chaque page : title unique et descriptif, hiérarchie h1 à h6 cohérente, contenu utile et bien structuré, liens internes explicites, images décrites et compressées pour accélérer l’affichage, attributs alt et médias placés dans leur contexte.\n\n" +
        "Le SEO éditorial part de l’intention de recherche : identifier le besoin réel de l’utilisateur, répondre à une question ou permettre une tâche, organiser le contenu selon son parcours (de la découverte à la décision), apporter des preuves, des exemples et aussi les limites de l’offre, mettre à jour les contenus importants. Un contenu qui répond vraiment à l’intention vaut mieux qu’un texte rempli de mots-clés.",
      keyRule:
        "Un tableau sert aux données, jamais à la mise en page : caption pour le titre, th pour les intitulés, thead, tbody et tfoot pour les parties, colspan et rowspan pour fusionner ; et chaque contenu répond à une intention réelle.",
      workedExample: {
        title: 'Rendre un tableau de tarifs lisible par les moteurs',
        statement:
          "Une école de langues affiche ses tarifs dans un tableau sans titre, où les intitulés « Langue », « Niveau », « Durée » et « Prix » sont de simples cellules en gras, et où la langue « Anglais », commune à deux niveaux, est répétée sur deux lignes. Le total du parcours complet est noyé parmi les autres lignes. Proposer un codage correct.",
        methodSteps: [
          "Ajouter une caption : « Tarifs des cours de langues ».",
          "Mettre les intitulés dans un thead, en cellules th.",
          "Placer les données dans un tbody ; fusionner « Anglais » sur deux lignes avec rowspan égal à 2.",
          "Placer la ligne du parcours complet dans un tfoot ; si son libellé couvre les colonnes Langue et Niveau, utiliser colspan égal à 2.",
        ],
        conclusion:
          "Le moteur sait ce que décrit le tableau, quels sont les intitulés, quelles cellules vont ensemble et quelle ligne est le total.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'piege',
          stepBadge: 'Règle d’or',
          stepTheme: 'Données, pas mise en page',
          stepTitle: 'Réserver les tableaux aux données',
          paragraphText:
            "Les moteurs aiment les tableaux bien codés, qui fournissent des données structurées.\n" +
            "• **Règle d’or** : ne jamais utiliser un tableau pour la mise en page (placer des colonnes, aligner des blocs).\n" +
            "• **Usage correct** : données comparatives ou chiffrées (tarifs, horaires, caractéristiques).\n" +
            "• **La mise en page** se fait en CSS.",
          exercise: vraiFaux(
            `${C3}_p3_q1`,
            "Vrai ou faux : construire toute la mise en page d’un site (menu à gauche, texte à droite) avec un grand tableau HTML est une bonne pratique SEO.",
            false,
            "Le tableau est réservé aux données comparatives ou chiffrées ; la mise en page se fait en CSS, sinon le moteur interprète mal la structure.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Structure',
          stepTheme: 'caption, thead, tbody, tfoot, th',
          stepTitle: 'Structurer un tableau de données',
          paragraphText:
            "Chaque partie du tableau a sa balise.\n" +
            "• **caption** : titre du tableau, pour que le moteur sache de quoi il parle.\n" +
            "• **thead, tbody, tfoot** : en-tête, données, bilan ou total.\n" +
            "• **th** (table header) : intitulé de colonne ou de ligne, bien plus explicite qu’une cellule td mise en gras.",
          visualSchema: FIG.tableau,
          exercise: trou(
            `${C3}_p3_q2`,
            "Pour donner un titre à un tableau afin que le moteur comprenne de quoi il parle, on utilise la balise ___.",
            ['caption', 'footer', 'strong', 'nav'],
            0,
            "La balise caption fournit le titre du tableau ; thead, tbody et tfoot en séparent les parties.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Fusion',
          stepTheme: 'colspan et rowspan',
          stepTitle: 'Fusionner des cellules avec colspan et rowspan',
          paragraphText:
            "On fusionne des cellules sans casser la logique de lecture du robot.\n" +
            "• **colspan égal à X** : fusionne X colonnes horizontalement (une catégorie qui regroupe plusieurs sous-colonnes).\n" +
            "• **rowspan égal à Y** : fusionne Y lignes verticalement (un critère commun à plusieurs lignes).\n" +
            "Exemple : un niveau « Débutant » commun à deux modules occupe une cellule avec rowspan égal à 2.",
          visualSchema: FIG.fusion,
          exercise: qcm(
            `${C3}_p3_q3`,
            "Dans un tableau d’horaires, l’intitulé « Matinée » doit couvrir trois colonnes côte à côte (8 h, 9 h, 10 h). Quel attribut utiliser sur sa cellule ?",
            ['rowspan égal à 3', 'colspan égal à 3', 'alt égal à 3', 'href égal à 3'],
            1,
            "Une fusion horizontale de trois colonnes se fait avec colspan égal à 3 ; rowspan fusionne des lignes verticalement.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'On-page',
          stepTheme: 'Les réglages de chaque page',
          stepTitle: 'Appliquer les règles du SEO on-page',
          paragraphText:
            "Chaque page se règle selon six points.\n" +
            "• **Title** unique et descriptif.\n" +
            "• **Hiérarchie h1 à h6** cohérente.\n" +
            "• **Contenu** utile et bien structuré.\n" +
            "• **Liens internes** explicites.\n" +
            "• **Images** décrites et compressées pour accélérer l’affichage.\n" +
            "• **Attributs alt** et médias placés dans leur contexte.",
          visualSchema: FIG.onPage,
          exercise: qcm(
            `${C3}_p3_q4`,
            "Un site de 40 pages utilise exactement le même title « Bienvenue » sur toutes ses pages. Quelle règle on-page est enfreinte ?",
            [
              "Les images doivent être compressées",
              "Chaque page doit avoir un title unique et descriptif",
              "Il faut un seul footer par site",
              "Les URL doivent contenir des chiffres",
            ],
            1,
            "Un title identique partout ne décrit aucune page : chaque page doit avoir un title unique qui résume son sujet.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Éditorial',
          stepTheme: 'Répondre à l’intention',
          stepTitle: 'Écrire selon l’intention de recherche',
          paragraphText:
            "Le SEO éditorial part du besoin réel de l’utilisateur.\n" +
            "• **Identifier** le besoin derrière la requête.\n" +
            "• **Répondre** à une question ou permettre une tâche.\n" +
            "• **Organiser** le contenu selon le parcours (découvrir, comparer, décider).\n" +
            "• **Prouver** : exemples, chiffres, témoignages, et aussi les limites de l’offre.\n" +
            "• **Mettre à jour** les contenus importants.",
          visualSchema: FIG.editorial,
          exercise: trou(
            `${C3}_p3_q5`,
            "En SEO éditorial, un bon contenu apporte des preuves, des exemples et aussi les ___ de l’offre, pour gagner la confiance.",
            ['limites', 'mots-clés', 'cookies', 'balises'],
            0,
            "Présenter honnêtement les limites, en plus des preuves et des exemples, renforce la crédibilité du contenu.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Le bon format pour la bonne intention',
          stepTitle: 'Adapter le contenu à la requête',
          paragraphText:
            "La même entreprise produit des contenus différents selon l’intention.\n" +
            "• **« comment entretenir un climatiseur »** (informationnelle) : un guide pas à pas.\n" +
            "• **« meilleur climatiseur basse consommation »** (commerciale) : un comparatif honnête.\n" +
            "• **« acheter climatiseur 12 000 BTU »** (transactionnelle) : une fiche produit avec prix, livraison et bouton d’achat.",
          visualSchema: FIG.requetes,
          exercise: qcm(
            `${C3}_p3_q6`,
            "Pour la requête « comment préparer son entretien d’embauche », quel contenu un cabinet de recrutement doit-il proposer ?",
            [
              "Une page de vente de ses services, sans conseil",
              "Un guide pratique qui répond à la question, avec un lien vers ses services d’accompagnement",
              "Une page qui répète « entretien d’embauche » cinquante fois",
              "Une page vide avec seulement un formulaire",
            ],
            1,
            "La requête est informationnelle : on répond d’abord par un guide utile, puis on oriente vers l’offre ; une page de vente répond mal à une question pédagogique.",
          ),
        },
        relierStep(
          7,
          'les balises de tableau',
          "Chaque balise de tableau structure une partie précise.\nAvant de continuer, vérifie que tu sais relier chaque balise à son rôle, de tête.",
          relier(
            `${C3}_p3_relier`,
            "Tableaux HTML : relie chaque balise ou attribut à son rôle.",
            [
              ['caption', 'Titre du tableau'],
              ['th', 'Intitulé de colonne ou de ligne'],
              ['tfoot', 'Ligne de bilan ou de total'],
              ['rowspan', 'Fusion de plusieurs lignes'],
            ],
            "caption titre le tableau, th marque les intitulés, tfoot contient le total et rowspan fusionne des lignes (colspan fusionne des colonnes).",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p4`,
      order: 4,
      title: 'Le SEO technique, les données structurées et le SEO local et international',
      summary:
        "Maîtriser la crawlabilité et l’indexabilité, les codes HTTP et les redirections, les canoniques, les données structurées Schema.org, le HTTPS, puis le SEO local et l’attribut hreflang.",
      conceptExplanation:
        "Le SEO technique vérifie d’abord la crawlabilité (les robots peuvent-ils accéder à la page ?) et l’indexabilité (la page peut-elle être indexée : pas de noindex, pas de canonique vers une autre page, contenu lisible ?).\n\n" +
        "Les codes HTTP sont les réponses du serveur : 200 (la page existe et s’affiche), 301 (redirection permanente : la page a définitivement changé d’adresse, et l’ancienne adresse transmet ses signaux à la nouvelle), 302 (redirection temporaire), 404 (page introuvable), 410 (page supprimée définitivement), 500 (erreur du serveur), 503 (service momentanément indisponible, par exemple pendant une maintenance). Quand on change l’adresse d’une page, on met une redirection 301 de l’ancienne vers la nouvelle ; on évite les chaînes de redirections (A vers B vers C) et les boucles.\n\n" +
        "Les canoniques règlent le contenu dupliqué : quand une même fiche produit est accessible par plusieurs URL (avec des paramètres de tri ou de suivi), le lien canonical désigne l’URL de référence. Le sitemap XML et le fichier robots.txt complètent le dispositif. Le HTTPS sécurise les échanges.\n\n" +
        "Les données structurées décrivent les entités et leurs propriétés (une recette, son temps de cuisson, sa note ; une entreprise, son adresse, ses horaires) dans un vocabulaire reconnu, le plus souvent Schema.org, généralement écrit au format JSON-LD. Elles facilitent l’interprétation des contenus et peuvent produire des extraits enrichis. Règles : décrire fidèlement ce qui est visible sur la page, respecter les règles de cohérence, et savoir qu’elles ne garantissent jamais automatiquement un résultat enrichi.\n\n" +
        "Le SEO local repose sur des informations locales cohérentes (nom, adresse, téléphone identiques partout), une fiche d’établissement complète et des avis gérés, des pages adaptées aux zones réellement desservies, et il évite les pages géographiques artificielles (cent pages identiques où seul le nom de la ville change). Le SEO international utilise l’attribut hreflang pour indiquer les variantes linguistiques ou régionales d’une même page (par exemple fr et en), afin que le moteur montre à chaque internaute la bonne version.",
      keyRule:
        "301 pour un déménagement définitif, 404 ou 410 pour une page disparue, canonical pour les doublons ; les données structurées décrivent ce qui est visible sans garantir d’extrait enrichi ; hreflang relie les versions linguistiques.",
      workedExample: {
        title: 'Planifier la refonte d’un site sans perdre son référencement',
        statement:
          "Une agence immobilière refait son site : l’ancienne page « location.html » devient « /location-appartements », la page « promo-2023 » est supprimée sans remplaçante, et chaque annonce est accessible avec et sans paramètre de tri. Que faire ?",
        methodSteps: [
          "« location.html » : redirection 301 vers « /location-appartements », pour transmettre ses signaux à la nouvelle adresse.",
          "« promo-2023 » : réponse 410 (supprimée définitivement), ou 404 ; on retire les liens internes qui y mènent.",
          "Annonces avec paramètres : lien canonical vers l’URL sans paramètre.",
          "Mettre à jour le sitemap XML avec les nouvelles adresses et vérifier l’absence de chaînes de redirections.",
        ],
        conclusion:
          "Redirections 301, codes adaptés et canoniques permettent de changer d’architecture sans perdre la visibilité acquise.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Codes HTTP',
          stepTheme: '200, 301, 404…',
          stepTitle: 'Connaître les codes HTTP',
          paragraphText:
            "Le serveur répond à chaque demande par un code.\n" +
            "• **200** : la page existe et s’affiche.\n" +
            "• **301** : redirection permanente ; **302** : redirection temporaire.\n" +
            "• **404** : page introuvable ; **410** : page supprimée définitivement.\n" +
            "• **500** : erreur du serveur ; **503** : service momentanément indisponible (maintenance).",
          visualSchema: FIG.codes,
          exercise: qcm(
            `${C3}_p4_q1`,
            "Un internaute clique sur un lien vers une page qui n’existe plus et le serveur répond « page introuvable ». Quel code HTTP est renvoyé ?",
            ['200', '301', '404', '503'],
            2,
            "Le code 404 signifie que la page demandée est introuvable.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Redirections',
          stepTheme: '301 ou 302 ?',
          stepTitle: 'Choisir la bonne redirection',
          paragraphText:
            "Une redirection envoie automatiquement d’une adresse vers une autre.\n" +
            "• **301 (permanente)** : la page a définitivement changé d’adresse ; ses signaux passent à la nouvelle URL.\n" +
            "• **302 (temporaire)** : changement provisoire (page en travaux, promotion de quelques jours).\n" +
            "• **À éviter** : chaînes de redirections (A vers B vers C) et boucles.",
          visualSchema: FIG.redirections,
          exercise: trou(
            `${C3}_p4_q2`,
            "Quand une page change définitivement d’adresse, on redirige l’ancienne URL vers la nouvelle avec une redirection ___.",
            ['301', '302', '404', '500'],
            0,
            "La redirection 301 est permanente et transmet les signaux de l’ancienne adresse à la nouvelle ; la 302 est temporaire.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Indexabilité',
          stepTheme: 'Crawlabilité et canoniques',
          stepTitle: 'Vérifier crawlabilité, indexabilité et canoniques',
          paragraphText:
            "Deux questions avant tout audit.\n" +
            "• **Crawlabilité** : les robots peuvent-ils accéder à la page (robots.txt, liens, serveur) ?\n" +
            "• **Indexabilité** : la page peut-elle être indexée (pas de noindex, pas de canonique vers une autre page, contenu lisible) ?\n" +
            "• **Canoniques** : quand une fiche est accessible par plusieurs URL (paramètres de tri ou de suivi), le lien canonical désigne la version de référence.",
          visualSchema: FIG.audit,
          exercise: qcm(
            `${C3}_p4_q3`,
            "La même fiche produit s’ouvre à trois adresses : sans paramètre, avec un tri par prix et avec un code de suivi publicitaire. Que faire pour éviter le contenu dupliqué ?",
            [
              "Supprimer la fiche produit",
              "Indiquer par un lien canonical l’URL sans paramètre comme version de référence",
              "Mettre les trois adresses en redirection 302 les unes vers les autres",
              "Ajouter trois titres h1",
            ],
            1,
            "Le lien canonical indique au moteur quelle URL représente le contenu : les variantes avec paramètres renvoient vers la version de référence.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Schema.org',
          stepTheme: 'Données structurées',
          stepTitle: 'Utiliser les données structurées',
          paragraphText:
            "Les données structurées décrivent les entités et leurs propriétés dans un vocabulaire reconnu.\n" +
            "• **Vocabulaire** : Schema.org, généralement écrit au format JSON-LD.\n" +
            "• **Exemples** : recette (temps de cuisson, note), entreprise locale (adresse, horaires), événement (date, lieu).\n" +
            "• **Effet** : interprétation facilitée, extraits enrichis possibles.\n" +
            "• **Règles** : décrire fidèlement ce qui est visible et rester cohérent.",
          visualSchema: FIG.schema,
          exercise: vraiFaux(
            `${C3}_p4_q4`,
            "Vrai ou faux : ajouter des données structurées Schema.org garantit automatiquement l’affichage d’étoiles et d’extraits enrichis dans les résultats.",
            false,
            "Les données structurées facilitent l’interprétation et rendent possibles les extraits enrichis, mais le moteur décide : aucun résultat enrichi n’est garanti.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Local',
          stepTheme: 'Fiche et cohérence',
          stepTitle: 'Travailler le SEO local',
          paragraphText:
            "Le SEO local aide les clients proches à trouver l’établissement.\n" +
            "• **Informations cohérentes** : nom, adresse et téléphone identiques sur toutes les plateformes.\n" +
            "• **Fiche d’établissement** complète, avis suivis et réponses.\n" +
            "• **Pages adaptées** aux zones réellement desservies.\n" +
            "• **À éviter** : les pages géographiques artificielles (des dizaines de pages identiques où seul le nom de la ville change).",
          visualSchema: FIG.local,
          exercise: qcm(
            `${C3}_p4_q5`,
            "Un plombier crée 80 pages identiques intitulées « Plombier à » suivi d’un nom de quartier différent, sans aucun contenu propre. Comment juger cette pratique ?",
            [
              "Excellente : plus de pages donne plus de visibilité",
              "À éviter : ce sont des pages géographiques artificielles",
              "Obligatoire pour le SEO local",
              "Elle remplace la fiche d’établissement",
            ],
            1,
            "Des pages géographiques artificielles, identiques à part le nom du lieu, sont à éviter ; mieux vaut des pages réellement adaptées aux zones desservies.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'definition',
          stepBadge: 'International',
          stepTheme: 'hreflang',
          stepTitle: 'Gérer les versions linguistiques avec hreflang',
          paragraphText:
            "Un site en plusieurs langues doit relier ses versions.\n" +
            "• **Attribut hreflang** : indique au moteur les variantes linguistiques ou régionales d’une même page (fr, en…).\n" +
            "• **But** : montrer à chaque internaute la version dans sa langue.\n" +
            "• **Règle** : chaque version renvoie vers les autres, de façon réciproque.",
          visualSchema: FIG.hreflang,
          exercise: trou(
            `${C3}_p4_q6`,
            "Pour signaler au moteur que deux pages sont les versions française et anglaise d’un même contenu, on utilise l’attribut ___.",
            ['hreflang', 'alt', 'noindex', 'colspan'],
            0,
            "L’attribut hreflang relie les variantes linguistiques d’une page pour que chaque internaute voie la bonne version.",
          ),
        },
        relierStep(
          7,
          'les codes HTTP',
          "Chaque code HTTP dit quelque chose de précis au robot.\nAvant de continuer, vérifie que tu sais relier chaque code à sa signification, de tête.",
          relier(
            `${C3}_p4_relier`,
            "Codes HTTP : relie chaque code à sa signification.",
            [
              ['200', 'Page trouvée et affichée'],
              ['301', 'Redirection permanente'],
              ['410', 'Page supprimée définitivement'],
              ['503', 'Service momentanément indisponible'],
            ],
            "200 : tout va bien ; 301 : la page a déménagé pour de bon ; 410 : elle a été supprimée définitivement ; 503 : le serveur est momentanément indisponible.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p5`,
      order: 5,
      title: 'Planifier les mots-clés et piloter une campagne SEA',
      summary:
        "Connaître Google Ads et Keyword Planner, distinguer volume et valeur, suivre les six éléments d’une campagne SEA, les modèles CPC, CPM et CPA, et comparer SEO et SEA.",
      conceptExplanation:
        "Google AdWords est devenu Google Ads en 2018. L’intention publicitaire diffère de l’intention SEO : en SEA, on paie pour apparaître sur des requêtes à forte valeur commerciale, quand en SEO on construit une visibilité durable sur un ensemble plus large de questions. Le Keyword Planner (planificateur de mots-clés) fournit des idées de mots-clés et des volumes de recherche, mais ces données sont indicatives (fourchettes, estimations). Il ne faut pas confondre volume et valeur commerciale : un mot-clé très recherché peut rapporter peu, alors qu’une requête rare mais précise (« acheter groupe électrogène 10 kVA ») peut convertir beaucoup. On teste donc les annonces, les pages d’atterrissage et on mesure les conversions.\n\n" +
        "Une campagne SEA s’articule autour de six éléments : l’objectif, les mots-clés, l’annonce, le budget, la page d’atterrissage (landing page) et la conversion. Les modèles de coût sont le CPC (coût par clic : on paie à chaque clic), le CPM (coût pour mille impressions : on paie mille affichages) et le CPA (coût par action : coût d’une conversion obtenue, inscription ou achat).\n\n" +
        "SEO et SEA se comparent ainsi : le SEO ne paie pas les clics (mais il a des coûts de contenu et de technique), agit sur le long terme, produit des effets durables et apporte de la crédibilité ; le SEA est payant, agit à court terme, s’arrête dès la fin du budget et offre une visibilité immédiate. Les deux se complètent : le SEA teste rapidement des mots-clés que le SEO travaillera ensuite.",
      formulas: [
        { name: 'Coûts publicitaires', formula: '\\text{CPC} = \\dfrac{\\text{coût}}{\\text{clics}} \\qquad \\text{CPM} = \\dfrac{\\text{coût}}{\\text{impressions}} \\times 1\\,000 \\qquad \\text{CPA} = \\dfrac{\\text{coût}}{\\text{actions}}' },
      ],
      keyRule:
        "En SEA, on cherche la valeur, pas le volume : un mot-clé rare et précis peut rapporter plus qu’un mot-clé très recherché ; le SEA donne de la visibilité immédiate qui s’arrête avec le budget, le SEO une visibilité durable.",
      workedExample: {
        title: 'Comparer deux mots-clés sur leur coût par action',
        statement:
          "Un vendeur de panneaux solaires teste deux mots-clés pendant un mois. « énergie solaire » : 100 000 FCFA dépensés, 1 000 clics, 4 demandes de devis. « installation panneau solaire maison prix » : 60 000 FCFA dépensés, 200 clics, 12 demandes de devis. Calculer le CPC et le CPA de chacun et conclure.",
        methodSteps: [
          "« énergie solaire » : CPC = 100 000 ÷ 1 000 = 100 FCFA ; CPA = 100 000 ÷ 4 = 25 000 FCFA.",
          "« installation panneau solaire maison prix » : CPC = 60 000 ÷ 200 = 300 FCFA ; CPA = 60 000 ÷ 12 = 5 000 FCFA.",
          "Le second mot-clé coûte plus cher par clic, mais cinq fois moins cher par demande de devis.",
        ],
        conclusion:
          "Le mot-clé précis, moins recherché, a beaucoup plus de valeur : on juge sur le CPA, pas sur le volume ni sur le CPC.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Google Ads',
          stepTheme: 'D’AdWords à Ads',
          stepTitle: 'Situer Google Ads et l’intention publicitaire',
          paragraphText:
            "Google AdWords est devenu Google Ads en 2018.\n" +
            "• **Intention publicitaire** : payer pour apparaître sur des requêtes à forte valeur commerciale.\n" +
            "• **Intention SEO** : construire une visibilité durable sur un ensemble plus large de questions.\n" +
            "• **Méthode** : tester annonces, pages d’atterrissage et conversions.",
          exercise: trou(
            `${C3}_p5_q1`,
            "L’ancien nom de la régie publicitaire de Google, Google AdWords, est devenu Google ___.",
            ['Ads', 'Analytics', 'Maps', 'Trends'],
            0,
            "Google AdWords a été renommé Google Ads ; Analytics sert à mesurer l’audience, Trends à suivre l’intérêt pour un sujet.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Volume ou valeur ?',
          stepTitle: 'Ne pas confondre volume et valeur commerciale',
          paragraphText:
            "Le Keyword Planner donne des idées de mots-clés et des volumes, mais ses données sont indicatives.\n" +
            "• **Volume** : nombre approximatif de recherches.\n" +
            "• **Valeur commerciale** : capacité à produire des conversions rentables.\n" +
            "• **Piège** : un mot-clé très recherché et vague peut rapporter peu ; une requête rare et précise peut convertir beaucoup.",
          visualSchema: FIG.volume,
          exercise: vraiFaux(
            `${C3}_p5_q2`,
            "Vrai ou faux : le mot-clé qui a le plus grand volume de recherche est toujours celui qui rapporte le plus de clients.",
            false,
            "Le volume ne dit rien de la valeur : une requête vague attire beaucoup de curieux, une requête précise attire des acheteurs.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Campagne',
          stepTheme: 'Six éléments',
          stepTitle: 'Connaître les éléments d’une campagne SEA',
          paragraphText:
            "Une campagne SEA s’articule autour de six éléments.\n" +
            "• **Objectif** : ce que l’on veut obtenir.\n" +
            "• **Mots-clés** : les recherches visées.\n" +
            "• **Annonce** : le message affiché.\n" +
            "• **Budget** : ce que l’on accepte de dépenser.\n" +
            "• **Landing page** : la page qui reçoit le clic.\n" +
            "• **Conversion** : l’action attendue (devis, inscription, achat).",
          visualSchema: FIG.campagne,
          exercise: qcm(
            `${C3}_p5_q3`,
            "Dans une campagne SEA, comment s’appelle la page sur laquelle arrive l’internaute après avoir cliqué sur l’annonce ?",
            ['La SERP', 'La landing page', 'Le sitemap', 'Le footer'],
            1,
            "La landing page (page d’atterrissage) reçoit le clic et doit prolonger l’annonce pour amener la conversion.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Modèles de coût',
          stepTheme: 'CPC, CPM, CPA',
          stepTitle: 'Calculer CPC, CPM et CPA',
          paragraphText:
            "Trois modèles de coût sont à connaître.\n" +
            "• **CPC** (coût par clic) : coût divisé par le nombre de clics.\n" +
            "• **CPM** (coût pour mille impressions) : coût divisé par les impressions, multiplié par 1 000.\n" +
            "• **CPA** (coût par action) : coût divisé par le nombre d’actions obtenues (inscriptions, achats).",
          visualSchema: FIG.couts,
          formula: {
            name: 'Les trois modèles',
            formula: '\\text{CPC} = \\dfrac{\\text{coût}}{\\text{clics}} \\qquad \\text{CPM} = \\dfrac{\\text{coût}}{\\text{impressions}} \\times 1\\,000 \\qquad \\text{CPA} = \\dfrac{\\text{coût}}{\\text{actions}}',
          },
          exercise: qcm(
            `${C3}_p5_q4`,
            "Une campagne coûte 75 000 FCFA, obtient 500 clics et 25 inscriptions. Quels sont son CPC et son CPA ?",
            [
              "CPC = 150 FCFA ; CPA = 3 000 FCFA",
              "CPC = 3 000 FCFA ; CPA = 150 FCFA",
              "CPC = 15 FCFA ; CPA = 300 FCFA",
              "CPC = 150 FCFA ; CPA = 20 FCFA",
            ],
            0,
            "CPC = 75 000 ÷ 500 = 150 FCFA ; CPA = 75 000 ÷ 25 = 3 000 FCFA par inscription.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'SEO ou SEA',
          stepTheme: 'Durée et coût',
          stepTitle: 'Comparer SEO et SEA',
          paragraphText:
            "Les deux leviers s’opposent sur quatre points.\n" +
            "• **Coût** : SEO sans paiement au clic (mais coûts de contenu et de technique) ; SEA payant.\n" +
            "• **Horizon** : SEO long terme ; SEA court terme.\n" +
            "• **Durée** : SEO durable ; SEA s’arrête dès la fin du budget.\n" +
            "• **Apport** : SEO crédibilité ; SEA visibilité immédiate.",
          visualSchema: FIG.seoSea,
          exercise: trou(
            `${C3}_p5_q5`,
            "Quand le budget d’une campagne SEA est épuisé, les annonces cessent d’être diffusées : la visibilité du SEA est donc ___ au budget.",
            ['liée', 'supérieure', 'étrangère', 'indifférente'],
            0,
            "Le SEA donne une visibilité immédiate mais liée au budget : elle s’arrête quand on cesse de payer, contrairement au SEO, durable.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Combiner',
          stepTheme: 'Tester puis installer',
          stepTitle: 'Combiner SEA et SEO',
          paragraphText:
            "Les deux leviers se complètent.\n" +
            "• **Le SEA teste vite** : en quelques semaines, il montre quels mots-clés apportent des conversions.\n" +
            "• **Le SEO installe dans la durée** : on écrit ensuite des contenus solides sur ces mots-clés rentables.\n" +
            "• **Résultat** : moins de dépenses publicitaires à long terme, sans perdre de visibilité au lancement.",
          visualSchema: FIG.combiner,
          exercise: qcm(
            `${C3}_p5_q6`,
            "Une start-up lance son site demain et n’a encore aucune visibilité naturelle. Quelle combinaison est la plus logique ?",
            [
              "Uniquement du SEO, et attendre plusieurs mois sans visiteurs",
              "Du SEA pour une visibilité immédiate, et du SEO en parallèle pour une visibilité durable",
              "Uniquement des affiches",
              "Ni SEO ni SEA",
            ],
            1,
            "Le SEA apporte des visites tout de suite pendant que le SEO, plus lent, construit une visibilité durable ; les données du SEA orientent aussi le travail SEO.",
          ),
        },
        relierStep(
          7,
          'les modèles de coût',
          "Chaque modèle de coût compte une chose différente.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C3}_p5_relier`,
            "SEA : relie chaque notion à sa définition.",
            [
              ['CPC', 'Paiement à chaque clic'],
              ['CPM', 'Coût de mille affichages'],
              ['CPA', 'Coût d’une action obtenue'],
              ['Keyword Planner', 'Idées et volumes indicatifs de mots-clés'],
            ],
            "Le CPC se paie au clic, le CPM pour mille affichages, le CPA mesure le coût d’une conversion, et le Keyword Planner propose des mots-clés avec des volumes indicatifs.",
          ),
        ),
      ],
    }),
  ],
};
