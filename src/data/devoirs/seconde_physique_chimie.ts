/**
 * « Exercices type devoir » des mini-leçons de physique-chimie de 2nde (fondateur, 2026-12-13).
 * Une entrée par mini-leçon : { id de la mini-leçon → exercice }. Chargé avec le paquet seconde_physique_chimie.
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';

const C1 = 'seconde_c_chimie_ch1';
const P1 = 'seconde_c_physique_ch1';
const C2 = 'seconde_c_chimie_ch2';
const P2 = 'seconde_c_physique_ch2';
const C3 = 'seconde_c_chimie_ch3';
const P3 = 'seconde_c_physique_ch3';
const C4 = 'seconde_c_chimie_ch4';
const P4 = 'seconde_c_physique_ch4';
const C5 = 'seconde_c_chimie_ch5';
const P5 = 'seconde_c_physique_ch5';
const C6 = 'seconde_c_chimie_ch6';
const P6 = 'seconde_c_physique_ch6';
const C7 = 'seconde_c_chimie_ch7';
const P7 = 'seconde_c_physique_ch7';
const C8 = 'seconde_c_chimie_ch8';
const P8 = 'seconde_c_physique_ch8';
const C9 = 'seconde_c_chimie_ch9';
const P9 = 'seconde_c_physique_ch9';
const C10 = 'seconde_c_chimie_ch10';
const P10 = 'seconde_c_physique_ch10';
const C11 = 'seconde_c_chimie_ch11';
const AC1 = 'seconde_a_chimie_ch1';
const AP1 = 'seconde_a_physique_ch1';
const AC2 = 'seconde_a_chimie_ch2';
const AP2 = 'seconde_a_physique_ch2';
const AC3 = 'seconde_a_chimie_ch3';
const AC4 = 'seconde_a_chimie_ch4';
const AC5 = 'seconde_a_chimie_ch5';
const AC6 = 'seconde_a_chimie_ch6';
const AC7 = 'seconde_a_chimie_ch7';
const AC8 = 'seconde_a_chimie_ch8';

/** Texte brut : les « \ » du LaTeX s'écrivent une seule fois. */
const r = String.raw;

export const DEVOIRS: Record<string, DevoirExercise> = {
  // ---------------------------------------------------------------------------
  // Chimie, leçon 1 : L'élément chimique (2nde C)
  // ---------------------------------------------------------------------------
  [`${C1}_p1_notion_element_etats`]: {
    id: `${C1}_p1_notion_element_etats_devoir`,
    statement: r`On considère les espèces chimiques suivantes : le fer Fe, le dichlore Cl₂, le chlorure de sodium NaCl, le méthane CH₄, l’ozone O₃ et l’acide sulfurique H₂SO₄.`,
    questions: [
      {
        ask: r`Quels sont, dans cette liste, les corps purs simples ?`,
        steps: [r`Un corps pur simple ne contient qu’une seule espèce d’atomes.`, r`Fe (fer seul), Cl₂ (chlore seul) et O₃ (oxygène seul) sont des corps purs simples.`],
        check: { options: ['Fe, Cl₂ et O₃', 'Fe et Cl₂ seulement', 'NaCl, CH₄ et H₂SO₄', 'Fe, O₃ et CH₄'], correct: 0 },
      },
      {
        ask: r`Quels sont les corps purs composés ? Justifie.`,
        steps: [r`Un corps pur composé contient des atomes d’éléments différents liés chimiquement.`, r`NaCl (Na et Cl), CH₄ (C et H) et H₂SO₄ (H, S et O) sont des corps purs composés.`],
        check: { options: ['NaCl, CH₄ et H₂SO₄', 'NaCl et Cl₂', 'O₃, CH₄ et H₂SO₄', 'Seulement H₂SO₄'], correct: 0 },
      },
      {
        ask: r`Combien d’éléments différents et combien d’atomes contient une molécule H₂SO₄ ?`,
        steps: [r`Éléments : hydrogène H, soufre S et oxygène O, soit $3$ éléments.`, r`Atomes : $2$ H $+\,1$ S $+\,4$ O $=7$ atomes.`],
        check: { options: ['$3$ éléments et $7$ atomes', '$3$ éléments et $3$ atomes', '$7$ éléments et $7$ atomes', '$2$ éléments et $6$ atomes'], correct: 0 },
      },
      {
        ask: r`Sous quel état (libre ou combiné) se trouve l’élément chlore dans Cl₂, puis dans NaCl ?`,
        steps: [r`Dans Cl₂, le chlore n’est lié qu’à lui-même : il est à l’état libre (corps simple).`, r`Dans NaCl, il est associé au sodium : il est à l’état combiné.`],
        check: { options: ['Libre dans Cl₂, combiné dans NaCl', 'Combiné dans les deux', 'Libre dans les deux', 'Combiné dans Cl₂, libre dans NaCl'], correct: 0 },
      },
    ],
  },

  [`${C1}_p2_oxydation_cuivre_acide_nitrique`]: {
    id: `${C1}_p2_oxydation_cuivre_acide_nitrique_devoir`,
    statement: r`On attaque $m=3{,}175$ g de cuivre par de l’acide nitrique concentré, en excès. L’équation-bilan est : Cu + 4 H⁺ + 2 NO₃⁻ → Cu²⁺ + 2 NO₂ + 2 H₂O. Donnée : $M(\text{Cu})=63{,}5$ g/mol.`,
    questions: [
      {
        ask: r`Calcule la quantité de matière de cuivre attaqué.`,
        steps: [r`$n=\dfrac{m}{M}=\dfrac{3{,}175}{63{,}5}$.`, r`$n(\text{Cu})=0{,}050$ mol.`],
        check: { options: [r`$0{,}050$ mol`, r`$0{,}50$ mol`, r`$201$ mol`, r`$0{,}020$ mol`], correct: 0 },
      },
      {
        ask: r`Quelle quantité d’ions Cu²⁺ obtient-on ? Quelle couleur prend la solution ?`,
        steps: [r`D’après l’équation, $1$ mol de Cu donne $1$ mol de Cu²⁺ : l’élément cuivre se conserve.`, r`$n(\text{Cu}^{2+})=0{,}050$ mol ; les ions Cu²⁺ colorent la solution en bleu.`],
        check: { options: [r`$0{,}050$ mol, solution bleue`, r`$0{,}10$ mol, solution bleue`, r`$0{,}050$ mol, solution rousse`, r`$0{,}025$ mol, solution incolore`], correct: 0 },
      },
      {
        ask: r`Quelle quantité de dioxyde d’azote NO₂ se dégage ? Pourquoi travaille-t-on sous la hotte ?`,
        steps: [r`$1$ mol de Cu donne $2$ mol de NO₂ : $n(\text{NO}_2)=2\times 0{,}050=0{,}10$ mol.`, r`NO₂ est un gaz roux toxique : on le fait aspirer par la hotte.`],
        check: { options: [r`$0{,}10$ mol ; NO₂ est toxique`, r`$0{,}050$ mol ; NO₂ est inflammable`, r`$0{,}20$ mol ; NO₂ est toxique`, r`$0{,}10$ mol ; NO₂ est sans danger`], correct: 0 },
      },
      {
        ask: r`Combien d’électrons chaque atome de cuivre perd-il ?`,
        steps: [r`L’atome Cu est neutre ; l’ion Cu²⁺ porte deux charges positives.`, r`Cu → Cu²⁺ + 2 e⁻ : chaque atome perd $2$ électrons (le cuivre est oxydé).`],
        check: { options: ['$2$', '$1$', '$29$', '$4$'], correct: 0 },
      },
    ],
  },

  [`${C1}_p3_precipitation_hydroxyde_cuivre`]: {
    id: `${C1}_p3_precipitation_hydroxyde_cuivre_devoir`,
    statement: r`Une solution bleue contient $0{,}030$ mol d’ions cuivre(II) Cu²⁺. On y ajoute goutte à goutte une solution d’hydroxyde de sodium (Na⁺ + OH⁻). Données : $M(\text{Cu})=63{,}5$ g/mol ; $M(\text{O})=16{,}0$ g/mol ; $M(\text{H})=1{,}0$ g/mol.`,
    questions: [
      {
        ask: r`Qu’observe-t-on ? Écris l’équation de la réaction.`,
        steps: [r`Il se forme un précipité gélatineux bleu d’hydroxyde de cuivre(II).`, r`Cu²⁺ + 2 OH⁻ → Cu(OH)₂.`],
        check: { options: ['Précipité bleu ; Cu²⁺ + 2 OH⁻ → Cu(OH)₂', 'Précipité noir ; Cu²⁺ + O²⁻ → CuO', 'Précipité bleu ; Cu²⁺ + OH⁻ → CuOH', 'Dépôt rouge ; Cu²⁺ + 2 e⁻ → Cu'], correct: 0 },
      },
      {
        ask: r`Quelle quantité minimale d’ions OH⁻ faut-il pour précipiter tous les ions Cu²⁺ ?`,
        steps: [r`L’équation indique $2$ OH⁻ pour $1$ Cu²⁺.`, r`$n(\text{OH}^-)=2\times 0{,}030=0{,}060$ mol.`],
        check: { options: [r`$0{,}060$ mol`, r`$0{,}030$ mol`, r`$0{,}015$ mol`, r`$0{,}090$ mol`], correct: 0 },
      },
      {
        ask: r`Calcule la masse de précipité obtenu.`,
        steps: [r`$M(\text{Cu(OH)}_2)=63{,}5+2\times(16{,}0+1{,}0)=97{,}5$ g/mol.`, r`$n(\text{Cu(OH)}_2)=n(\text{Cu}^{2+})=0{,}030$ mol.`, r`$m=n\times M=0{,}030\times 97{,}5\approx 2{,}93$ g.`],
        check: { options: [r`$2{,}93$ g`, r`$2{,}43$ g`, r`$1{,}91$ g`, r`$5{,}85$ g`], correct: 0 },
      },
      {
        ask: r`Comment sépare-t-on le précipité de la solution ? Quel rôle jouent les ions Na⁺ ?`,
        steps: [r`On sépare un solide d’un liquide par filtration.`, r`Les ions Na⁺ ne participent pas à la réaction : ce sont des ions spectateurs.`],
        check: { options: ['Filtration ; Na⁺ est spectateur', 'Distillation ; Na⁺ est spectateur', 'Filtration ; Na⁺ forme le précipité', 'Évaporation ; Na⁺ réagit avec Cu²⁺'], correct: 0 },
      },
    ],
  },

  [`${C1}_p4_deshydratation_thermique`]: {
    id: `${C1}_p4_deshydratation_thermique_devoir`,
    statement: r`On chauffe doucement $4{,}875$ g d’hydroxyde de cuivre(II) Cu(OH)₂ dans un tube à essai. Équation : Cu(OH)₂ → CuO + H₂O. Données : $M(\text{Cu(OH)}_2)=97{,}5$ g/mol ; $M(\text{CuO})=79{,}5$ g/mol ; $M(\text{H}_2\text{O})=18{,}0$ g/mol.`,
    questions: [
      {
        ask: r`Décris les observations.`,
        steps: [r`Le solide bleu noircit : il se forme de l’oxyde de cuivre(II) CuO, poudre noire.`, r`Une buée se dépose sur les parois froides du tube : c’est de l’eau.`],
        check: { options: ['Le bleu devient noir, buée sur les parois', 'Le bleu devient rouge, gaz roux', 'Le bleu devient blanc, aucun gaz', 'Le noir devient bleu, buée'], correct: 0 },
      },
      {
        ask: r`Calcule la quantité de matière de Cu(OH)₂ chauffé.`,
        steps: [r`$n=\dfrac{m}{M}=\dfrac{4{,}875}{97{,}5}$.`, r`$n=0{,}050$ mol.`],
        check: { options: [r`$0{,}050$ mol`, r`$0{,}50$ mol`, r`$0{,}061$ mol`, r`$20$ mol`], correct: 0 },
      },
      {
        ask: r`Calcule la masse d’oxyde de cuivre(II) obtenue.`,
        steps: [r`$1$ mol de Cu(OH)₂ donne $1$ mol de CuO : $n(\text{CuO})=0{,}050$ mol.`, r`$m(\text{CuO})=0{,}050\times 79{,}5\approx 3{,}98$ g.`],
        check: { options: [r`$3{,}98$ g`, r`$4{,}88$ g`, r`$3{,}18$ g`, r`$0{,}90$ g`], correct: 0 },
      },
      {
        ask: r`Calcule la masse d’eau libérée et vérifie la conservation de la masse.`,
        steps: [r`$n(\text{H}_2\text{O})=0{,}050$ mol, donc $m=0{,}050\times 18{,}0=0{,}90$ g.`, r`$3{,}975+0{,}90=4{,}875$ g : la masse des produits égale celle du réactif.`],
        check: { options: [r`$0{,}90$ g ; la masse se conserve`, r`$1{,}80$ g ; la masse se conserve`, r`$0{,}90$ g ; la masse diminue`, r`$0{,}45$ g ; la masse se conserve`], correct: 0 },
      },
    ],
  },

  [`${C1}_p5_reduction_cuo_carbone`]: {
    id: `${C1}_p5_reduction_cuo_carbone_devoir`,
    statement: r`On chauffe fortement un mélange de $7{,}95$ g d’oxyde de cuivre(II) CuO et de carbone C en poudre. Il se forme du cuivre métal et du dioxyde de carbone. Données : $M(\text{CuO})=79{,}5$ g/mol ; $M(\text{Cu})=63{,}5$ g/mol ; $M(\text{C})=12{,}0$ g/mol.`,
    questions: [
      {
        ask: r`Écris l’équation-bilan équilibrée de la réaction.`,
        steps: [r`Réactifs : CuO et C ; produits : Cu et CO₂.`, r`Il faut $2$ atomes d’oxygène pour un CO₂, donc $2$ CuO : 2 CuO + C → 2 Cu + CO₂.`],
        check: { options: ['2 CuO + C → 2 Cu + CO₂', 'CuO + C → Cu + CO₂', 'CuO + C → Cu + CO', '2 CuO + 2 C → 2 Cu + CO₂'], correct: 0 },
      },
      {
        ask: r`Quelle masse minimale de carbone faut-il pour réduire tout l’oxyde ?`,
        steps: [r`$n(\text{CuO})=\dfrac{7{,}95}{79{,}5}=0{,}10$ mol.`, r`Il faut $1$ C pour $2$ CuO : $n(\text{C})=0{,}050$ mol.`, r`$m(\text{C})=0{,}050\times 12{,}0=0{,}60$ g.`],
        check: { options: [r`$0{,}60$ g`, r`$1{,}20$ g`, r`$0{,}30$ g`, r`$0{,}10$ g`], correct: 0 },
      },
      {
        ask: r`Calcule la masse de cuivre obtenue.`,
        steps: [r`$2$ CuO donnent $2$ Cu : $n(\text{Cu})=0{,}10$ mol.`, r`$m(\text{Cu})=0{,}10\times 63{,}5=6{,}35$ g.`],
        check: { options: [r`$6{,}35$ g`, r`$7{,}95$ g`, r`$3{,}18$ g`, r`$12{,}7$ g`], correct: 0 },
      },
      {
        ask: r`Comment identifie-t-on le gaz dégagé ? Quel est le rôle du carbone ?`,
        steps: [r`Le dioxyde de carbone trouble l’eau de chaux.`, r`Le carbone arrache l’oxygène à l’oxyde de cuivre : c’est le réducteur.`],
        check: { options: ['Il trouble l’eau de chaux ; C est le réducteur', 'Il rallume une bûchette ; C est le réducteur', 'Il trouble l’eau de chaux ; C est oxydé en Cu', 'Il est roux ; C est un catalyseur'], correct: 0 },
      },
    ],
  },

  [`${C1}_p6_action_fer_ions_cuivre`]: {
    id: `${C1}_p6_action_fer_ions_cuivre_devoir`,
    statement: r`On plonge de la paille de fer, en excès, dans une solution bleue de sulfate de cuivre contenant $0{,}040$ mol d’ions Cu²⁺. Équation : Fe + Cu²⁺ → Fe²⁺ + Cu. Données : $M(\text{Fe})=56{,}0$ g/mol ; $M(\text{Cu})=63{,}5$ g/mol.`,
    questions: [
      {
        ask: r`Décris les observations en fin de réaction.`,
        steps: [r`Un dépôt rouge de cuivre se forme sur le fer.`, r`La solution perd sa couleur bleue (les ions Cu²⁺ disparaissent) et devient vert pâle (ions Fe²⁺).`],
        check: { options: ['Dépôt rouge, solution vert pâle', 'Dépôt gris, solution bleu foncé', 'Dégagement gazeux roux, solution bleue', 'Précipité bleu, solution incolore'], correct: 0 },
      },
      {
        ask: r`Calcule la masse de fer consommé.`,
        steps: [r`$1$ Fe réagit avec $1$ Cu²⁺ : $n(\text{Fe})=0{,}040$ mol.`, r`$m(\text{Fe})=0{,}040\times 56{,}0=2{,}24$ g.`],
        check: { options: [r`$2{,}24$ g`, r`$2{,}54$ g`, r`$1{,}12$ g`, r`$4{,}48$ g`], correct: 0 },
      },
      {
        ask: r`Calcule la masse de cuivre déposé.`,
        steps: [r`$n(\text{Cu})=n(\text{Cu}^{2+})=0{,}040$ mol.`, r`$m(\text{Cu})=0{,}040\times 63{,}5=2{,}54$ g.`],
        check: { options: [r`$2{,}54$ g`, r`$2{,}24$ g`, r`$1{,}27$ g`, r`$5{,}08$ g`], correct: 0 },
      },
      {
        ask: r`Quel transfert d’électrons a lieu ? Comment caractériser les ions Fe²⁺ formés ?`,
        steps: [r`Chaque atome de fer cède $2$ électrons à un ion Cu²⁺ : Fe → Fe²⁺ + 2 e⁻ et Cu²⁺ + 2 e⁻ → Cu.`, r`Avec quelques gouttes de soude, Fe²⁺ donne un précipité vert d’hydroxyde de fer(II).`],
        check: { options: ['Fe cède 2 e⁻ à Cu²⁺ ; précipité vert avec la soude', 'Cu²⁺ cède 2 e⁻ à Fe ; précipité vert avec la soude', 'Fe cède 2 e⁻ à Cu²⁺ ; précipité bleu avec la soude', 'Aucun transfert ; flamme jaune'], correct: 0 },
      },
    ],
  },

  [`${C1}_p7_principe_conservation_element`]: {
    id: `${C1}_p7_principe_conservation_element_devoir`,
    statement: r`Un élève réalise le cycle du cuivre à partir de $m_0=1{,}27$ g de cuivre : Cu → Cu²⁺ → Cu(OH)₂ → CuO → Cu. Il récupère $1{,}14$ g de cuivre à la fin. Données : $M(\text{Cu})=63{,}5$ g/mol ; $M(\text{CuO})=79{,}5$ g/mol.`,
    questions: [
      {
        ask: r`Quelle masse de cuivre devrait-il récupérer en théorie ? Pourquoi ?`,
        steps: [r`Au cours d’une réaction chimique, aucun élément ne se crée ni ne se détruit.`, r`Tout le cuivre de départ se retrouve à la fin : $1{,}27$ g en théorie.`],
        check: { options: [r`$1{,}27$ g : l’élément cuivre se conserve`, r`$1{,}14$ g : une partie du cuivre est détruite`, r`$0$ g : le cuivre est transformé en autre élément`, r`$1{,}59$ g : le cuivre gagne de l’oxygène`], correct: 0 },
      },
      {
        ask: r`Calcule la masse d’oxyde de cuivre(II) CuO formée à l’avant-dernière étape (en théorie).`,
        steps: [r`$n(\text{Cu})=\dfrac{1{,}27}{63{,}5}=0{,}020$ mol, et chaque étape garde $0{,}020$ mol d’élément cuivre.`, r`$m(\text{CuO})=0{,}020\times 79{,}5=1{,}59$ g.`],
        check: { options: [r`$1{,}59$ g`, r`$1{,}27$ g`, r`$0{,}32$ g`, r`$3{,}18$ g`], correct: 0 },
      },
      {
        ask: r`Calcule le pourcentage de cuivre récupéré. Comment expliquer l’écart ?`,
        steps: [r`$\dfrac{1{,}14}{1{,}27}\times 100\approx 89{,}8\,\%$, soit environ $90\,\%$.`, r`Le cuivre n’est pas détruit : des pertes se produisent lors des manipulations (filtration, transvasements, précipité resté sur le filtre).`],
        check: { options: [r`Environ $90\,\%$ ; pertes de manipulation`, r`Environ $90\,\%$ ; une partie du cuivre est détruite`, r`Environ $111\,\%$ ; pertes de manipulation`, r`Environ $10\,\%$ ; le cuivre s’est évaporé`], correct: 0 },
      },
      {
        ask: r`Équilibre l’équation de combustion du fer : … Fe + … O₂ → Fe₃O₄.`,
        steps: [r`Fe₃O₄ contient $3$ Fe : on met $3$ devant Fe.`, r`Il contient $4$ O, soit $2$ molécules O₂ : 3 Fe + 2 O₂ → Fe₃O₄.`],
        check: { options: ['3 Fe + 2 O₂ → Fe₃O₄', '3 Fe + 4 O₂ → Fe₃O₄', 'Fe + 2 O₂ → Fe₃O₄', '3 Fe + O₂ → Fe₃O₄'], correct: 0 },
      },
    ],
  },

  [`${C1}_p8_symboles_chimiques_regles`]: {
    id: `${C1}_p8_symboles_chimiques_regles_devoir`,
    statement: r`Les symboles chimiques suivent les règles de Berzélius : une majuscule, suivie si besoin d’une minuscule, souvent tirée du nom latin. Noms latins utiles : hydrargyrum (mercure), argentum (argent), stannum (étain).`,
    questions: [
      {
        ask: r`Quel est le symbole du mercure ?`,
        steps: [r`On part du nom latin hydrargyrum : H majuscule, puis une minuscule pour le distinguer de l’hydrogène H.`, r`Le symbole est Hg.`],
        check: { options: ['Hg', 'Me', 'HG', 'Mc'], correct: 0 },
      },
      {
        ask: r`Quels sont les symboles de l’argent et de l’étain ?`,
        steps: [r`Argentum donne Ag.`, r`Stannum donne Sn.`],
        check: { options: ['Ag et Sn', 'Ar et Et', 'AG et SN', 'Ag et St'], correct: 0 },
      },
      {
        ask: r`Parmi les écritures Mg, MN, Zn et Ca, laquelle ne respecte pas les règles ?`,
        steps: [r`La deuxième lettre d’un symbole est toujours une minuscule.`, r`MN est incorrect : le manganèse s’écrit Mn.`],
        check: { options: ['MN', 'Mg', 'Zn', 'Ca'], correct: 0 },
      },
      {
        ask: r`Quelle différence y a-t-il entre « Ni » et « NI » ?`,
        steps: [r`Ni (une majuscule et une minuscule) est le symbole d’un seul élément : le nickel.`, r`NI (deux majuscules) désignerait l’association de deux éléments, l’azote N et l’iode I.`],
        check: { options: ['Ni est un élément ; NI associe deux éléments', 'Aucune différence', 'NI est un élément ; Ni associe deux éléments', 'Les deux désignent l’azote'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Physique, leçon 1 : Le mouvement (2nde C)
  // ---------------------------------------------------------------------------
  [`${P1}_p1_relativite_du_mouvement`]: {
    id: `${P1}_p1_relativite_du_mouvement_devoir`,
    statement: r`Awa est assise dans un bus qui roule en ligne droite à vitesse constante. Koffi attend, debout, à un arrêt au bord de la route. Pendant que le bus passe devant Koffi, Awa laisse tomber sa clé.`,
    questions: [
      {
        ask: r`Quel est l’état d’Awa par rapport au bus, puis par rapport à Koffi ?`,
        steps: [r`Par rapport au bus, la position d’Awa ne change pas : elle est au repos.`, r`Par rapport à Koffi (lié au sol), elle avance avec le bus : elle est en mouvement.`],
        check: { options: ['Au repos par rapport au bus, en mouvement par rapport à Koffi', 'En mouvement dans les deux cas', 'Au repos dans les deux cas', 'En mouvement par rapport au bus, au repos par rapport à Koffi'], correct: 0 },
      },
      {
        ask: r`Quelle est la trajectoire de la clé pour Awa ?`,
        steps: [r`Dans le bus, la clé a la même vitesse horizontale qu’Awa : elle ne se décale pas par rapport à elle.`, r`Pour Awa, la clé tombe suivant une droite verticale.`],
        check: { options: ['Une droite verticale', 'Une parabole', 'Un cercle', 'Une droite oblique vers l’arrière'], correct: 0 },
      },
      {
        ask: r`Quelle est la trajectoire de la clé pour Koffi ?`,
        steps: [r`Pour Koffi, la clé avance avec la vitesse du bus tout en tombant.`, r`Sa trajectoire est courbe : un arc de parabole.`],
        check: { options: ['Un arc de parabole', 'Une droite verticale', 'Un cercle', 'Elle reste immobile'], correct: 0 },
      },
      {
        ask: r`Le chauffeur dit « Awa est immobile », Koffi dit « Awa bouge ». Qui a raison ?`,
        steps: [r`Le mouvement est relatif : il dépend du solide de référence choisi.`, r`Les deux ont raison, chacun dans son référentiel (le bus pour le chauffeur, le sol pour Koffi).`],
        check: { options: ['Les deux, chacun dans son référentiel', 'Seulement le chauffeur', 'Seulement Koffi', 'Aucun des deux'], correct: 0 },
      },
    ],
  },

  [`${P1}_p2_trois_referentiels_classiques`]: {
    id: `${P1}_p2_trois_referentiels_classiques_devoir`,
    statement: r`On veut étudier quatre mouvements : un satellite GPS qui tourne autour de la Terre, la planète Jupiter qui tourne autour du Soleil, un ballon frappé par un footballeur, et la rotation de la Terre sur elle-même.`,
    questions: [
      {
        ask: r`Quel référentiel choisir pour le satellite GPS ?`,
        steps: [r`Le satellite tourne autour de la Terre.`, r`On utilise le référentiel géocentrique (centre de la Terre, axes vers des étoiles fixes).`],
        check: { options: ['Géocentrique', 'Terrestre', 'Héliocentrique', 'Celui du satellite'], correct: 0 },
      },
      {
        ask: r`Quel référentiel choisir pour Jupiter ?`,
        steps: [r`Jupiter tourne autour du Soleil.`, r`On utilise le référentiel héliocentrique (centre du Soleil, axes vers des étoiles fixes).`],
        check: { options: ['Héliocentrique', 'Géocentrique', 'Terrestre', 'Celui de Jupiter'], correct: 0 },
      },
      {
        ask: r`Quel référentiel choisir pour le ballon ? Pourquoi pas le référentiel héliocentrique ?`,
        steps: [r`Le mouvement est court et se fait au sol : on choisit le référentiel terrestre.`, r`Le référentiel héliocentrique compliquerait la description sans rien apporter (le ballon suivrait aussi la Terre autour du Soleil).`],
        check: { options: ['Terrestre : c’est le plus simple pour un mouvement au sol', 'Héliocentrique : c’est le plus précis', 'Géocentrique : le ballon tourne autour de la Terre', 'Aucun référentiel n’est nécessaire'], correct: 0 },
      },
      {
        ask: r`Dans le référentiel géocentrique, quel est le mouvement de la Terre ?`,
        steps: [r`Le centre de la Terre est fixe dans ce référentiel.`, r`La Terre y tourne sur elle-même, en environ $23$ h $56$ min.`],
        check: { options: ['Elle tourne sur elle-même', 'Elle tourne autour du Soleil', 'Elle est totalement immobile', 'Elle se déplace en ligne droite'], correct: 0 },
      },
    ],
  },

  [`${P1}_p3_vecteur_position_espace`]: {
    id: `${P1}_p3_vecteur_position_espace_devoir`,
    statement: r`Dans un repère orthonormé $(O\,;\vec i,\vec j)$ lié au sol (unité : le mètre), un mobile occupe la position $M(9\,;12)$ à un instant donné. Plus tard, un autre mobile passe de $M_1(-2\,;3)$ à $M_2(4\,;11)$. Un troisième mobile, sur l’axe $(Ox)$, a pour vecteur-position $\overrightarrow{OP}=-5\,\vec i$.`,
    questions: [
      {
        ask: r`Écris le vecteur-position $\overrightarrow{OM}$ et calcule sa norme.`,
        steps: [r`$\overrightarrow{OM}=9\,\vec i+12\,\vec j$.`, r`$\|\overrightarrow{OM}\|=\sqrt{9^2+12^2}=\sqrt{81+144}=\sqrt{225}=15$ m.`],
        check: { options: [r`$9\,\vec i+12\,\vec j$ ; $15$ m`, r`$9\,\vec i+12\,\vec j$ ; $21$ m`, r`$12\,\vec i+9\,\vec j$ ; $15$ m`, r`$9\,\vec i+12\,\vec j$ ; $225$ m`], correct: 0 },
      },
      {
        ask: r`Donne les coordonnées du vecteur déplacement $\overrightarrow{M_1M_2}$.`,
        steps: [r`$\overrightarrow{M_1M_2}(x_2-x_1\,;y_2-y_1)$.`, r`$\left(4-(-2)\,;11-3\right)=(6\,;8)$.`],
        check: { options: [r`$(6\,;8)$`, r`$(2\,;14)$`, r`$(-6\,;-8)$`, r`$(2\,;8)$`], correct: 0 },
      },
      {
        ask: r`Calcule la longueur du déplacement $M_1M_2$.`,
        steps: [r`$M_1M_2=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}$.`, r`$M_1M_2=10$ m.`],
        check: { options: [r`$10$ m`, r`$14$ m`, r`$100$ m`, r`$7$ m`], correct: 0 },
      },
      {
        ask: r`À quelle distance de $O$ se trouve le troisième mobile ? De quel côté ?`,
        steps: [r`Une distance est positive : $OP=|-5|=5$ m.`, r`Le signe moins indique que $P$ est du côté des abscisses négatives.`],
        check: { options: [r`$5$ m, côté négatif de l’axe`, r`$-5$ m`, r`$5$ m, côté positif de l’axe`, r`$25$ m, côté négatif`], correct: 0 },
      },
    ],
  },

  [`${P1}_p4_trajectoire_et_temps`]: {
    id: `${P1}_p4_trajectoire_et_temps_devoir`,
    statement: r`Un coureur part à la date $t_1=1{,}6$ s et franchit l’arrivée à la date $t_2=6{,}9$ s. Par ailleurs, on observe l’extrémité de l’aiguille d’une horloge murale, un ballon lancé en l’air obliquement, et un enfant assis sur un manège qui tourne.`,
    questions: [
      {
        ask: r`Calcule la durée du parcours du coureur.`,
        steps: [r`$\Delta t=t_2-t_1=6{,}9-1{,}6$.`, r`$\Delta t=5{,}3$ s (une durée est toujours positive).`],
        check: { options: [r`$5{,}3$ s`, r`$8{,}5$ s`, r`$-5{,}3$ s`, r`$4{,}3$ s`], correct: 0 },
      },
      {
        ask: r`Quelle est la trajectoire de l’extrémité de l’aiguille par rapport au cadran ?`,
        steps: [r`L’extrémité reste à distance constante de l’axe de l’aiguille.`, r`Sa trajectoire est un cercle : elle est circulaire.`],
        check: { options: ['Circulaire', 'Rectiligne', 'Parabolique', 'Elle est immobile'], correct: 0 },
      },
      {
        ask: r`Quelle est la trajectoire du ballon par rapport au sol ?`,
        steps: [r`Le ballon monte puis redescend en avançant.`, r`Sa trajectoire est curviligne : un arc de parabole.`],
        check: { options: ['Curviligne (arc de parabole)', 'Rectiligne', 'Circulaire', 'Un point'], correct: 0 },
      },
      {
        ask: r`Quelle est la trajectoire de l’enfant par rapport au manège, puis par rapport au sol ?`,
        steps: [r`Par rapport au manège, l’enfant ne bouge pas : sa « trajectoire » se réduit à un point.`, r`Par rapport au sol, il tourne autour de l’axe : trajectoire circulaire. La trajectoire dépend du référentiel.`],
        check: { options: ['Un point, puis un cercle', 'Un cercle dans les deux cas', 'Un cercle, puis un point', 'Une droite, puis un cercle'], correct: 0 },
      },
    ],
  },

  [`${P1}_p5_vitesse_moyenne`]: {
    id: `${P1}_p5_vitesse_moyenne_devoir`,
    statement: r`1) Un cycliste parcourt $720$ m en $48$ s. 2) Une moto roule à la vitesse moyenne de $14$ m/s pendant $50$ s. 3) Un train doit parcourir $2\,400$ m à la vitesse moyenne de $16$ m/s. 4) Un taxi parcourt $300$ m en $20$ s, s’arrête $15$ s pour prendre un client, puis parcourt $400$ m en $35$ s.`,
    questions: [
      {
        ask: r`Calcule la vitesse moyenne du cycliste.`,
        steps: [r`$V_m=\dfrac{d}{\Delta t}=\dfrac{720}{48}$.`, r`$V_m=15$ m/s.`],
        check: { options: [r`$15$ m/s`, r`$34\,560$ m/s`, r`$0{,}067$ m/s`, r`$12$ m/s`], correct: 0 },
      },
      {
        ask: r`Calcule la distance parcourue par la moto.`,
        steps: [r`$d=V_m\times\Delta t=14\times 50$.`, r`$d=700$ m.`],
        check: { options: [r`$700$ m`, r`$64$ m`, r`$3{,}6$ m`, r`$7\,000$ m`], correct: 0 },
      },
      {
        ask: r`Calcule la durée du trajet du train.`,
        steps: [r`$\Delta t=\dfrac{d}{V_m}=\dfrac{2\,400}{16}=150$ s.`, r`Soit $2$ min $30$ s.`],
        check: { options: [r`$150$ s`, r`$38\,400$ s`, r`$15$ s`, r`$1\,500$ s`], correct: 0 },
      },
      {
        ask: r`Calcule la vitesse moyenne du taxi sur l’ensemble du trajet.`,
        steps: [r`Distance totale : $300+400=700$ m. Durée totale, arrêt compris : $20+15+35=70$ s.`, r`$V_m=\dfrac{700}{70}=10$ m/s.`],
        check: { options: [r`$10$ m/s`, r`$12{,}7$ m/s`, r`$13{,}2$ m/s`, r`$26{,}4$ m/s`], correct: 0 },
      },
    ],
  },

  [`${P1}_p6_conversion_unites_vitesse`]: {
    id: `${P1}_p6_conversion_unites_vitesse_devoir`,
    statement: r`On rappelle que $1$ m/s $=3{,}6$ km/h. Un camion roule à $81$ km/h, une antilope court à $15$ m/s, une tortue avance à $1{,}25$ m/s et un avion vole à $864$ km/h.`,
    questions: [
      {
        ask: r`Convertis la vitesse du camion en m/s.`,
        steps: [r`De km/h vers m/s, on divise par $3{,}6$.`, r`$\dfrac{81}{3{,}6}=22{,}5$ m/s.`],
        check: { options: [r`$22{,}5$ m/s`, r`$291{,}6$ m/s`, r`$81\,000$ m/s`, r`$2{,}25$ m/s`], correct: 0 },
      },
      {
        ask: r`Convertis la vitesse de l’antilope en km/h.`,
        steps: [r`De m/s vers km/h, on multiplie par $3{,}6$.`, r`$15\times 3{,}6=54$ km/h.`],
        check: { options: [r`$54$ km/h`, r`$4{,}2$ km/h`, r`$15\,000$ km/h`, r`$540$ km/h`], correct: 0 },
      },
      {
        ask: r`Convertis la vitesse de la tortue en km/h.`,
        steps: [r`$1{,}25\times 3{,}6=4{,}5$ km/h.`],
        check: { options: [r`$4{,}5$ km/h`, r`$0{,}35$ km/h`, r`$45$ km/h`, r`$3{,}6$ km/h`], correct: 0 },
      },
      {
        ask: r`Quelle distance l’avion parcourt-il en $5$ secondes ?`,
        steps: [r`$\dfrac{864}{3{,}6}=240$ m/s : l’avion parcourt $240$ m chaque seconde.`, r`En $5$ s : $240\times 5=1\,200$ m.`],
        check: { options: [r`$1\,200$ m`, r`$240$ m`, r`$4\,320$ m`, r`$15\,552$ m`], correct: 0 },
      },
    ],
  },

  [`${P1}_p7_chronophotographie`]: {
    id: `${P1}_p7_chronophotographie_devoir`,
    statement: r`Une chronophotographie est réalisée avec une durée $\tau=25$ ms entre deux positions successives $M_0$, $M_1$, $M_2$… d’un mobile. Pour un palet A, les points sont alignés et les distances successives valent $2{,}4$ cm ; $2{,}4$ cm ; $2{,}4$ cm ; $2{,}4$ cm. Pour un palet B, les points sont alignés et les distances valent $4{,}0$ cm ; $3{,}2$ cm ; $2{,}4$ cm ; $1{,}6$ cm.`,
    questions: [
      {
        ask: r`Exprime $\tau$ en secondes.`,
        steps: [r`$1$ ms $=10^{-3}$ s.`, r`$\tau=25\times 10^{-3}=0{,}025$ s.`],
        check: { options: [r`$0{,}025$ s`, r`$0{,}25$ s`, r`$2{,}5$ s`, r`$25\,000$ s`], correct: 0 },
      },
      {
        ask: r`Quelle durée sépare les positions $M_2$ et $M_7$ ?`,
        steps: [r`Entre $M_2$ et $M_7$, il y a $7-2=5$ intervalles.`, r`$\Delta t=5\tau=5\times 0{,}025=0{,}125$ s.`],
        check: { options: [r`$0{,}125$ s`, r`$0{,}175$ s`, r`$0{,}150$ s`, r`$0{,}100$ s`], correct: 0 },
      },
      {
        ask: r`Quel est le mouvement du palet A ?`,
        steps: [r`Points alignés : trajectoire rectiligne.`, r`Distances égales pendant des durées égales : vitesse constante. Mouvement rectiligne uniforme.`],
        check: { options: ['Rectiligne uniforme', 'Rectiligne accéléré', 'Rectiligne ralenti', 'Circulaire uniforme'], correct: 0 },
      },
      {
        ask: r`Quel est le mouvement du palet B ?`,
        steps: [r`Points alignés : trajectoire rectiligne.`, r`Les distances diminuent pendant des durées égales : la vitesse diminue. Mouvement rectiligne ralenti (décéléré).`],
        check: { options: ['Rectiligne ralenti', 'Rectiligne accéléré', 'Rectiligne uniforme', 'Curviligne accéléré'], correct: 0 },
      },
    ],
  },

  [`${P1}_p8_vitesse_instantanee`]: {
    id: `${P1}_p8_vitesse_instantanee_devoir`,
    statement: r`Enregistrement 1 : $\tau=60$ ms, positions $M_0$ à $M_9$, et la distance réelle $M_4M_6$ vaut $8{,}4$ cm. Enregistrement 2 : $\tau=50$ ms ; il est reproduit à l’échelle $\dfrac15$ ($1$ cm reproduit représente $5$ cm réels) et on y mesure $M_1M_3=2{,}6$ cm.`,
    questions: [
      {
        ask: r`Calcule la vitesse instantanée $v_5$ au point $M_5$ de l’enregistrement 1.`,
        steps: [r`$v_5=\dfrac{M_4M_6}{2\tau}$ avec $M_4M_6=0{,}084$ m et $2\tau=0{,}12$ s.`, r`$v_5=\dfrac{0{,}084}{0{,}12}=0{,}70$ m/s.`],
        check: { options: [r`$0{,}70$ m/s`, r`$1{,}4$ m/s`, r`$0{,}14$ m/s`, r`$70$ m/s`], correct: 0 },
      },
      {
        ask: r`Quelle est la distance réelle $M_1M_3$ de l’enregistrement 2 ?`,
        steps: [r`Distance réelle $=$ distance mesurée $\times 5$.`, r`$2{,}6\times 5=13$ cm $=0{,}13$ m.`],
        check: { options: [r`$13$ cm`, r`$0{,}52$ cm`, r`$2{,}6$ cm`, r`$26$ cm`], correct: 0 },
      },
      {
        ask: r`Calcule la vitesse instantanée $v_2$ de l’enregistrement 2.`,
        steps: [r`$v_2=\dfrac{M_1M_3}{2\tau}=\dfrac{0{,}13}{0{,}10}$.`, r`$v_2=1{,}3$ m/s. (On divise par $2\tau$ car $2$ intervalles séparent $M_1$ et $M_3$.)`],
        check: { options: [r`$1{,}3$ m/s`, r`$2{,}6$ m/s`, r`$0{,}26$ m/s`, r`$0{,}65$ m/s`], correct: 0 },
      },
      {
        ask: r`Peut-on calculer de la même façon la vitesse au point $M_9$ de l’enregistrement 1 ?`,
        steps: [r`La méthode demande le point précédent et le point suivant.`, r`$M_9$ est la dernière position : il n’y a pas de $M_{10}$, donc on ne peut pas.`],
        check: { options: [r`Non : il n’y a pas de point $M_{10}$`, r`Oui : $v_9=\dfrac{M_8M_9}{2\tau}$`, r`Oui : $v_9=v_5$`, r`Non : la vitesse y est nulle`], correct: 0 },
      },
    ],
  },

  [`${P1}_p9_vecteur_vitesse_caracteristiques`]: {
    id: `${P1}_p9_vecteur_vitesse_caracteristiques_devoir`,
    statement: r`1) On représente une vitesse de $14$ m/s avec l’échelle $1$ cm $\leftrightarrow 4$ m/s. 2) Avec l’échelle $1$ cm $\leftrightarrow 0{,}25$ m/s, une flèche mesure $2{,}4$ cm. 3) Sur une chronophotographie de durée $\tau=40$ ms, la trajectoire est courbe et la distance réelle $M_5M_7$ vaut $7{,}2$ cm ; on veut tracer $\vec v_6$ avec l’échelle $1$ cm $\leftrightarrow 0{,}3$ m/s.`,
    questions: [
      {
        ask: r`Quelle longueur doit avoir la flèche de $14$ m/s ?`,
        steps: [r`Longueur $=\dfrac{14}{4}$.`, r`$3{,}5$ cm.`],
        check: { options: [r`$3{,}5$ cm`, r`$56$ cm`, r`$4$ cm`, r`$1{,}4$ cm`], correct: 0 },
      },
      {
        ask: r`Quelle vitesse représente la flèche de $2{,}4$ cm ?`,
        steps: [r`Vitesse $=2{,}4\times 0{,}25$.`, r`$0{,}6$ m/s.`],
        check: { options: [r`$0{,}6$ m/s`, r`$9{,}6$ m/s`, r`$2{,}65$ m/s`, r`$0{,}1$ m/s`], correct: 0 },
      },
      {
        ask: r`Calcule $v_6$.`,
        steps: [r`$v_6=\dfrac{M_5M_7}{2\tau}=\dfrac{0{,}072}{0{,}080}$.`, r`$v_6=0{,}9$ m/s.`],
        check: { options: [r`$0{,}9$ m/s`, r`$1{,}8$ m/s`, r`$0{,}09$ m/s`, r`$0{,}45$ m/s`], correct: 0 },
      },
      {
        ask: r`Donne les quatre caractéristiques de $\vec v_6$, avec la longueur de sa flèche.`,
        steps: [
          r`Origine : le point $M_6$. Direction : la tangente à la trajectoire en $M_6$, approchée par la droite $(M_5M_7)$.`,
          r`Sens : celui du mouvement. Norme : $0{,}9$ m/s.`,
          r`Longueur de la flèche : $\dfrac{0{,}9}{0{,}3}=3$ cm.`,
        ],
        check: { options: [r`Origine $M_6$, parallèle à $(M_5M_7)$, sens du mouvement, $3$ cm`, r`Origine $M_5$, parallèle à $(M_5M_7)$, sens du mouvement, $3$ cm`, r`Origine $M_6$, perpendiculaire à $(M_5M_7)$, sens du mouvement, $3$ cm`, r`Origine $M_6$, parallèle à $(M_5M_7)$, sens du mouvement, $0{,}27$ cm`], correct: 0 },
      },
    ],
  },

  [`${P1}_p10_mouvement_rectiligne_uniforme`]: {
    id: `${P1}_p10_mouvement_rectiligne_uniforme_devoir`,
    statement: r`Un chariot se déplace sur un axe $(Ox)$ selon l’équation horaire $x(t)=4t-6$, avec $x$ en mètres et $t$ en secondes.`,
    questions: [
      {
        ask: r`Quelle est la nature du mouvement ? Donne la vitesse et la position initiale.`,
        steps: [r`$x(t)$ est une fonction affine du temps de la forme $v\,t+x_0$ : le mouvement est rectiligne uniforme.`, r`Par identification : $v=4$ m/s et $x_0=-6$ m.`],
        check: { options: [r`MRU, $v=4$ m/s, $x_0=-6$ m`, r`MRU, $v=-6$ m/s, $x_0=4$ m`, r`Accéléré, $v=4$ m/s, $x_0=-6$ m`, r`MRU, $v=4$ m/s, $x_0=6$ m`], correct: 0 },
      },
      {
        ask: r`Calcule la position du chariot à $t=5$ s.`,
        steps: [r`$x(5)=4\times 5-6$.`, r`$x(5)=14$ m.`],
        check: { options: [r`$14$ m`, r`$20$ m`, r`$26$ m`, r`$-1$ m`], correct: 0 },
      },
      {
        ask: r`À quelle date le chariot passe-t-il à l’abscisse $x=30$ m ?`,
        steps: [r`$4t-6=30\iff 4t=36$.`, r`$t=9$ s.`],
        check: { options: [r`$9$ s`, r`$6$ s`, r`$7{,}5$ s`, r`$114$ s`], correct: 0 },
      },
      {
        ask: r`Quelle distance le chariot parcourt-il entre $t=2$ s et $t=7$ s ?`,
        steps: [r`$x(2)=2$ m et $x(7)=22$ m.`, r`$d=22-2=20$ m (c’est aussi $v\times\Delta t=4\times 5$).`],
        check: { options: [r`$20$ m`, r`$22$ m`, r`$28$ m`, r`$36$ m`], correct: 0 },
      },
    ],
  },

  [`${P1}_p11_mouvements_rectilignes_varies`]: {
    id: `${P1}_p11_mouvements_rectilignes_varies_devoir`,
    statement: r`1) Sur une chronophotographie d’un mobile qui se déplace en ligne droite, les distances successives valent $1{,}5$ cm ; $2{,}5$ cm ; $3{,}5$ cm ; $4{,}5$ cm. 2) Une voiture passe de $15$ m/s à $27$ m/s en $6$ s en ligne droite. 3) Un camion freine en ligne droite et passe de $24$ m/s à l’arrêt en $8$ s. 4) On lance une pierre verticalement vers le haut.`,
    questions: [
      {
        ask: r`Quelle est la nature du mouvement du mobile de la chronophotographie ?`,
        steps: [r`La trajectoire est rectiligne et les distances augmentent de $1$ cm à chaque intervalle.`, r`La vitesse augmente : mouvement rectiligne accéléré.`],
        check: { options: ['Rectiligne accéléré', 'Rectiligne uniforme', 'Rectiligne ralenti', 'Circulaire'], correct: 0 },
      },
      {
        ask: r`De combien la vitesse de la voiture augmente-t-elle en moyenne chaque seconde ?`,
        steps: [r`$\dfrac{\Delta v}{\Delta t}=\dfrac{27-15}{6}=\dfrac{12}{6}$.`, r`$2$ m/s par seconde, soit $2$ m/s².`],
        check: { options: [r`$2$ m/s²`, r`$12$ m/s²`, r`$7$ m/s²`, r`$4{,}5$ m/s²`], correct: 0 },
      },
      {
        ask: r`Calcule la variation moyenne de vitesse par seconde du camion.`,
        steps: [r`$\dfrac{\Delta v}{\Delta t}=\dfrac{0-24}{8}$.`, r`$-3$ m/s² : la vitesse diminue de $3$ m/s chaque seconde (décélération).`],
        check: { options: [r`$-3$ m/s²`, r`$3$ m/s²`, r`$-192$ m/s²`, r`$-0{,}33$ m/s²`], correct: 0 },
      },
      {
        ask: r`Décris le mouvement de la pierre pendant la montée, puis pendant la descente.`,
        steps: [r`Pendant la montée, le poids s’oppose au mouvement : la vitesse diminue jusqu’à s’annuler au sommet (mouvement décéléré).`, r`Pendant la descente, la vitesse augmente : mouvement accéléré.`],
        check: { options: ['Décéléré à la montée, accéléré à la descente', 'Accéléré à la montée, décéléré à la descente', 'Uniforme dans les deux phases', 'Accéléré dans les deux phases'], correct: 0 },
      },
    ],
  },

  [`${P1}_p12_mouvement_circulaire_uniforme`]: {
    id: `${P1}_p12_mouvement_circulaire_uniforme_devoir`,
    statement: r`Un point $A$ de la jante d’une roue de rayon $R=0{,}30$ m tourne d’un mouvement circulaire uniforme de période $T=0{,}60$ s. Un ventilateur tourne à $900$ tours par minute. On prendra $\pi\approx 3{,}14$.`,
    questions: [
      {
        ask: r`Calcule la vitesse du point $A$.`,
        steps: [r`En un tour, $A$ parcourt $2\pi R$ en une durée $T$ : $v=\dfrac{2\pi R}{T}$.`, r`$v=\dfrac{2\times 3{,}14\times 0{,}30}{0{,}60}=\dfrac{1{,}884}{0{,}60}=3{,}14$ m/s.`],
        check: { options: [r`$3{,}14$ m/s`, r`$1{,}57$ m/s`, r`$0{,}31$ m/s`, r`$6{,}28$ m/s`], correct: 0 },
      },
      {
        ask: r`Calcule la fréquence de rotation de la roue.`,
        steps: [r`$N=\dfrac1T=\dfrac{1}{0{,}60}$.`, r`$N\approx 1{,}67$ Hz (tours par seconde).`],
        check: { options: [r`$1{,}67$ Hz`, r`$0{,}60$ Hz`, r`$60$ Hz`, r`$3{,}14$ Hz`], correct: 0 },
      },
      {
        ask: r`Calcule la fréquence puis la période du ventilateur.`,
        steps: [r`$N=\dfrac{900}{60}=15$ Hz.`, r`$T=\dfrac1N=\dfrac{1}{15}\approx 0{,}067$ s.`],
        check: { options: [r`$15$ Hz et $0{,}067$ s`, r`$900$ Hz et $0{,}0011$ s`, r`$15$ Hz et $15$ s`, r`$54\,000$ Hz et $0{,}067$ s`], correct: 0 },
      },
      {
        ask: r`Le vecteur-vitesse de $A$ est-il constant ? Comment est-il orienté par rapport au rayon ?`,
        steps: [r`Sa norme est constante, mais sa direction change à chaque instant : le vecteur-vitesse n’est pas constant.`, r`Il est tangent au cercle, donc perpendiculaire au rayon en $A$.`],
        check: { options: ['Non ; il est perpendiculaire au rayon', 'Oui ; il est perpendiculaire au rayon', 'Non ; il est dirigé selon le rayon', 'Oui ; il est dirigé vers le centre'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Chimie, leçon 2 : Structure de l'atome (2nde C)
  // ---------------------------------------------------------------------------
  [`${C2}_p1`]: {
    id: `${C2}_p1_devoir`,
    statement: r`Le noyau d’un atome d’aluminium contient $13$ protons. Charge élémentaire : $e=1{,}6\times 10^{-19}$ C. Le noyau d’un autre atome X porte une charge $Q=+12{,}8\times 10^{-19}$ C.`,
    questions: [
      {
        ask: r`Combien d’électrons possède l’atome d’aluminium ? Justifie.`,
        steps: [r`Un atome est électriquement neutre : il a autant d’électrons que de protons.`, r`L’atome d’aluminium possède $13$ électrons.`],
        check: { options: ['$13$', '$26$', '$14$', '$0$'], correct: 0 },
      },
      {
        ask: r`Calcule la charge du noyau d’aluminium.`,
        steps: [r`Chaque proton porte $+e$ : $Q=13\times 1{,}6\times 10^{-19}$.`, r`$Q=20{,}8\times 10^{-19}=2{,}08\times 10^{-18}$ C.`],
        check: { options: [r`$2{,}08\times 10^{-18}$ C`, r`$1{,}6\times 10^{-19}$ C`, r`$-2{,}08\times 10^{-18}$ C`, r`$8{,}1\times 10^{-19}$ C`], correct: 0 },
      },
      {
        ask: r`Combien de protons contient le noyau de l’atome X ?`,
        steps: [r`Nombre de protons $=\dfrac{Q}{e}=\dfrac{12{,}8\times 10^{-19}}{1{,}6\times 10^{-19}}$.`, r`$X$ possède $8$ protons.`],
        check: { options: ['$8$', '$12$', '$16$', '$128$'], correct: 0 },
      },
      {
        ask: r`Quelle est la charge du cortège électronique de l’aluminium, puis la charge totale de l’atome ?`,
        steps: [r`$13$ électrons de charge $-e$ : $-13\times 1{,}6\times 10^{-19}=-2{,}08\times 10^{-18}$ C.`, r`Charge totale : $+2{,}08\times 10^{-18}-2{,}08\times 10^{-18}=0$ C.`],
        check: { options: [r`$-2{,}08\times 10^{-18}$ C ; $0$ C`, r`$+2{,}08\times 10^{-18}$ C ; $0$ C`, r`$-2{,}08\times 10^{-18}$ C ; $+2{,}08\times 10^{-18}$ C`, r`$0$ C ; $0$ C`], correct: 0 },
      },
    ],
  },

  [`${C2}_p2`]: {
    id: `${C2}_p2_devoir`,
    statement: r`On considère les nucléides ⁵⁶₂₆Fe, ²⁷₁₃Al, ²⁴₁₂Mg et ²⁶₁₂Mg. Données : $Z(\text{N})=7$, $Z(\text{O})=8$, $Z(\text{P})=15$, $Z(\text{S})=16$.`,
    questions: [
      {
        ask: r`Donne la composition du noyau ⁵⁶₂₆Fe et le nombre d’électrons de l’atome.`,
        steps: [r`$Z=26$ protons et $N=A-Z=56-26=30$ neutrons.`, r`L’atome est neutre : $26$ électrons.`],
        check: { options: [r`$26$ protons, $30$ neutrons, $26$ électrons`, r`$26$ protons, $56$ neutrons, $26$ électrons`, r`$30$ protons, $26$ neutrons, $30$ électrons`, r`$56$ protons, $26$ neutrons, $56$ électrons`], correct: 0 },
      },
      {
        ask: r`Combien de neutrons contient le noyau ²⁷₁₃Al ?`,
        steps: [r`$N=A-Z=27-13$.`, r`$N=14$ neutrons.`],
        check: { options: ['$14$', '$13$', '$27$', '$40$'], correct: 0 },
      },
      {
        ask: r`²⁴₁₂Mg et ²⁶₁₂Mg sont-ils des isotopes ? Justifie.`,
        steps: [r`Ils ont le même $Z=12$ (même élément magnésium) et des $A$ différents.`, r`Ils ont donc des nombres de neutrons différents ($12$ et $14$) : ce sont des isotopes.`],
        check: { options: [r`Oui : même $Z$, $A$ différents`, r`Non : leurs $A$ sont différents`, r`Oui : même $A$, $Z$ différents`, r`Non : leurs nombres de neutrons sont égaux`], correct: 0 },
      },
      {
        ask: r`Un atome possède $16$ neutrons et un nombre de masse $A=31$. Quel est son numéro atomique ? De quel élément s’agit-il ?`,
        steps: [r`$Z=A-N=31-16=15$.`, r`D’après les données, $Z=15$ correspond au phosphore P.`],
        check: { options: [r`$Z=15$ : phosphore`, r`$Z=16$ : soufre`, r`$Z=47$ : inconnu`, r`$Z=15$ : azote`], correct: 0 },
      },
    ],
  },

  [`${C2}_p3`]: {
    id: `${C2}_p3_devoir`,
    statement: r`Masse d’un nucléon : $m_n\approx m_p=1{,}67\times 10^{-27}$ kg. On étudie l’atome d’aluminium ²⁷₁₃Al. Le rayon de cet atome vaut environ $1{,}2\times 10^{-10}$ m et celui de son noyau environ $4{,}0\times 10^{-15}$ m.`,
    questions: [
      {
        ask: r`Calcule la masse approchée d’un atome d’aluminium.`,
        steps: [r`La masse des électrons est négligeable : $m\approx A\times m_p$.`, r`$m\approx 27\times 1{,}67\times 10^{-27}\approx 4{,}51\times 10^{-26}$ kg.`],
        check: { options: [r`$4{,}51\times 10^{-26}$ kg`, r`$2{,}17\times 10^{-26}$ kg`, r`$4{,}51\times 10^{-27}$ kg`, r`$1{,}67\times 10^{-27}$ kg`], correct: 0 },
      },
      {
        ask: r`Combien d’atomes d’aluminium contient une feuille de $1{,}0$ g ?`,
        steps: [r`$1{,}0$ g $=1{,}0\times 10^{-3}$ kg.`, r`$N=\dfrac{1{,}0\times 10^{-3}}{4{,}51\times 10^{-26}}\approx 2{,}2\times 10^{22}$ atomes.`],
        check: { options: [r`$2{,}2\times 10^{22}$`, r`$4{,}5\times 10^{-23}$`, r`$2{,}2\times 10^{25}$`, r`$6{,}0\times 10^{23}$`], correct: 0 },
      },
      {
        ask: r`Combien de fois le rayon de l’atome est-il plus grand que celui du noyau ?`,
        steps: [r`$\dfrac{1{,}2\times 10^{-10}}{4{,}0\times 10^{-15}}=0{,}3\times 10^{5}$.`, r`Soit $3\times 10^{4}=30\,000$ fois.`],
        check: { options: [r`$30\,000$ fois`, r`$300$ fois`, r`$3\times 10^{25}$ fois`, r`$100\,000$ fois`], correct: 0 },
      },
      {
        ask: r`Si le noyau avait la taille d’une bille de rayon $2$ cm, quel serait le rayon de l’atome ? Que peux-tu en conclure ?`,
        steps: [r`On multiplie par le même rapport : $2\times 30\,000=60\,000$ cm $=600$ m.`, r`Entre le noyau et les électrons, il y a surtout du vide : la structure de l’atome est lacunaire.`],
        check: { options: [r`$600$ m ; l’atome est surtout fait de vide`, r`$6$ m ; l’atome est plein`, r`$60$ cm ; l’atome est surtout fait de vide`, r`$600$ m ; le noyau occupe tout l’atome`], correct: 0 },
      },
    ],
  },

  [`${C2}_p4`]: {
    id: `${C2}_p4_devoir`,
    statement: r`On donne les numéros atomiques : sodium $Z=11$, soufre $Z=16$ et azote $Z=7$. La couche K contient au plus $2$ électrons, la couche L au plus $8$.`,
    questions: [
      {
        ask: r`Écris la formule électronique de l’atome de sodium.`,
        steps: [r`On remplit K ($2$ électrons), puis L ($8$), il reste $11-10=1$ électron pour M.`, r`Na : K² L⁸ M¹.`],
        check: { options: ['K² L⁸ M¹', 'K² L⁹', 'K¹ L⁸ M²', 'K² L⁷ M²'], correct: 0 },
      },
      {
        ask: r`Écris la formule électronique du soufre. Combien a-t-il d’électrons externes ?`,
        steps: [r`$16=2+8+6$ : S : K² L⁸ M⁶.`, r`La couche externe M porte $6$ électrons.`],
        check: { options: ['K² L⁸ M⁶ ; 6 électrons externes', 'K² L⁸ M⁶ ; 16 électrons externes', 'K² L⁶ M⁸ ; 8 électrons externes', 'K² L⁸ M⁶ ; 8 électrons externes'], correct: 0 },
      },
      {
        ask: r`Décris la représentation de Lewis de l’atome de soufre.`,
        steps: [r`On place les $6$ électrons externes sur les $4$ côtés du symbole S : un par côté d’abord, puis on complète par paires, soit $6=2+2+1+1$.`, r`On obtient $2$ doublets (tirets) et $2$ électrons célibataires (points).`],
        check: { options: ['2 doublets et 2 électrons célibataires', '3 doublets', '6 électrons célibataires', '1 doublet et 4 électrons célibataires'], correct: 0 },
      },
      {
        ask: r`Écris la formule électronique de l’azote et décris sa représentation de Lewis.`,
        steps: [r`$7=2+5$ : N : K² L⁵, soit $5$ électrons externes.`, r`$5=2+1+1+1$ : $1$ doublet et $3$ électrons célibataires.`],
        check: { options: ['K² L⁵ ; 1 doublet et 3 célibataires', 'K² L⁵ ; 2 doublets et 1 célibataire', 'K² L⁵ ; 5 célibataires', 'K¹ L⁶ ; 3 doublets'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Physique, leçon 2 : Actions mécaniques ou forces (2nde C)
  // ---------------------------------------------------------------------------
  [`${P2}_p1_effets_force_ressort`]: {
    id: `${P2}_p1_effets_force_ressort_devoir`,
    statement: r`Un ressort R₁ a une longueur à vide $l_0=15$ cm et une constante de raideur $k=40$ N/m ; il est accroché verticalement à un support. Un autre ressort R₂, de longueur à vide $20$ cm, mesure $23$ cm quand on le tire avec une force de $9$ N.`,
    questions: [
      {
        ask: r`On tire sur R₁ avec une force de $2{,}4$ N. Calcule son allongement et sa nouvelle longueur.`,
        steps: [r`$T=k\,x$, donc $x=\dfrac{T}{k}=\dfrac{2{,}4}{40}=0{,}060$ m $=6{,}0$ cm.`, r`$l=l_0+x=15+6=21$ cm.`],
        check: { options: [r`$6{,}0$ cm ; $21$ cm`, r`$96$ cm ; $111$ cm`, r`$6{,}0$ cm ; $9$ cm`, r`$0{,}6$ cm ; $15{,}6$ cm`], correct: 0 },
      },
      {
        ask: r`Calcule la constante de raideur de R₂.`,
        steps: [r`Allongement : $x=23-20=3$ cm $=0{,}030$ m.`, r`$k=\dfrac{T}{x}=\dfrac{9}{0{,}030}=300$ N/m.`],
        check: { options: [r`$300$ N/m`, r`$3$ N/m`, r`$0{,}39$ N/m`, r`$27$ N/m`], correct: 0 },
      },
      {
        ask: r`Quelle force faut-il exercer pour que R₁ mesure $25$ cm ?`,
        steps: [r`$x=25-15=10$ cm $=0{,}10$ m.`, r`$T=k\,x=40\times 0{,}10=4$ N.`],
        check: { options: [r`$4$ N`, r`$10$ N`, r`$400$ N`, r`$1$ N`], correct: 0 },
      },
      {
        ask: r`Un objet est suspendu immobile à R₁. Donne les caractéristiques de la tension exercée par le ressort sur l’objet.`,
        steps: [r`Point d’application : le point d’attache de l’objet au ressort. Direction : la verticale (l’axe du ressort).`, r`Sens : vers le haut (le ressort retient l’objet). Intensité : $T=k\,x$, mesurable au dynamomètre.`],
        check: { options: ['Point d’attache, verticale, vers le haut, T = kx', 'Centre de gravité, verticale, vers le bas, T = kx', 'Point d’attache, horizontale, vers le haut, T = k/x', 'Point d’attache, verticale, vers le bas, T = kl₀'], correct: 0 },
      },
    ],
  },

  [`${P2}_p2_actions_reparties_archimede_actions_reciproques`]: {
    id: `${P2}_p2_actions_reparties_archimede_actions_reciproques_devoir`,
    statement: r`On prendra $g=10$ N/kg et la masse volumique de l’eau $\rho=1\,000$ kg/m³. Un caillou de masse $0{,}60$ kg est suspendu à un dynamomètre ; complètement immergé dans l’eau, le dynamomètre indique $4{,}2$ N. Par ailleurs, un livre de masse $1{,}5$ kg est posé sur une table.`,
    questions: [
      {
        ask: r`Calcule le poids du caillou. Quelles sont les caractéristiques de cette force ?`,
        steps: [r`$P=m\,g=0{,}60\times 10=6{,}0$ N.`, r`Force à distance répartie dans le volume, appliquée au centre de gravité, verticale, vers le bas.`],
        check: { options: [r`$6{,}0$ N, verticale vers le bas`, r`$0{,}06$ N, verticale vers le bas`, r`$6{,}0$ N, verticale vers le haut`, r`$60$ N, verticale vers le bas`], correct: 0 },
      },
      {
        ask: r`Calcule la poussée d’Archimède subie par le caillou.`,
        steps: [r`Le poids apparent (indication du dynamomètre dans l’eau) vaut $P_{\text{app}}=P-P_A$.`, r`$P_A=P-P_{\text{app}}=6{,}0-4{,}2=1{,}8$ N.`],
        check: { options: [r`$1{,}8$ N`, r`$10{,}2$ N`, r`$4{,}2$ N`, r`$0{,}70$ N`], correct: 0 },
      },
      {
        ask: r`Déduis-en le volume du caillou.`,
        steps: [r`$P_A=\rho\,V\,g$, donc $V=\dfrac{P_A}{\rho\,g}=\dfrac{1{,}8}{1\,000\times 10}$.`, r`$V=1{,}8\times 10^{-4}$ m³ $=180$ cm³.`],
        check: { options: [r`$180$ cm³`, r`$18$ cm³`, r`$1\,800$ cm³`, r`$0{,}18$ cm³`], correct: 0 },
      },
      {
        ask: r`Compare la force exercée par le livre sur la table et celle exercée par la table sur le livre.`,
        steps: [r`Principe des actions réciproques : $\vec F_{\text{livre/table}}=-\vec F_{\text{table/livre}}$.`, r`Même droite d’action et même intensité, $m\,g=15$ N, mais sens opposés et points d’application différents (l’une sur la table, l’autre sur le livre).`],
        check: { options: [r`Même intensité $15$ N, sens opposés, appliquées sur deux corps différents`, r`La table pousse plus fort : $30$ N`, r`Elles s’annulent car elles s’appliquent sur le livre`, r`Même sens, $15$ N chacune`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Chimie, leçon 3 : Classification périodique (2nde C)
  // ---------------------------------------------------------------------------
  [`${C3}_p1`]: {
    id: `${C3}_p1_devoir`,
    statement: r`On donne les numéros atomiques : lithium $Z=3$, oxygène $Z=8$, phosphore $Z=15$, chlore $Z=17$. Le nombre de couches occupées donne la ligne (période), le nombre d’électrons de la couche externe donne la colonne.`,
    questions: [
      {
        ask: r`Situe le phosphore dans la classification périodique.`,
        steps: [r`$15=2+8+5$ : P : K² L⁸ M⁵.`, r`$3$ couches : 3ᵉ ligne ; $5$ électrons externes : 5ᵉ colonne.`],
        check: { options: ['3ᵉ ligne, 5ᵉ colonne', '5ᵉ ligne, 3ᵉ colonne', '3ᵉ ligne, 15ᵉ colonne', '2ᵉ ligne, 5ᵉ colonne'], correct: 0 },
      },
      {
        ask: r`Situe le lithium dans la classification périodique.`,
        steps: [r`$3=2+1$ : Li : K² L¹.`, r`$2$ couches : 2ᵉ ligne ; $1$ électron externe : 1ʳᵉ colonne.`],
        check: { options: ['2ᵉ ligne, 1ʳᵉ colonne', '1ʳᵉ ligne, 2ᵉ colonne', '2ᵉ ligne, 3ᵉ colonne', '3ᵉ ligne, 1ʳᵉ colonne'], correct: 0 },
      },
      {
        ask: r`Un élément est situé dans la 2ᵉ ligne et la 6ᵉ colonne. Quel est son numéro atomique ? Lequel est-ce ?`,
        steps: [r`2ᵉ ligne : couches K et L ; 6ᵉ colonne : $6$ électrons sur L. Formule : K² L⁶.`, r`$Z=2+6=8$ : c’est l’oxygène.`],
        check: { options: [r`$Z=8$ : oxygène`, r`$Z=12$ : inconnu`, r`$Z=6$ : carbone`, r`$Z=16$ : soufre`], correct: 0 },
      },
      {
        ask: r`Les nucléides ³⁵₁₇Cl et ³⁷₁₇Cl occupent-ils la même case ? Justifie.`,
        steps: [r`Les éléments sont classés par numéro atomique $Z$ croissant ; une case correspond à une valeur de $Z$.`, r`Les deux ont $Z=17$ : ce sont des isotopes, ils occupent la même case.`],
        check: { options: [r`Oui : même $Z=17$`, r`Non : leurs $A$ diffèrent`, r`Non : ils sont dans deux colonnes voisines`, r`Oui : même nombre de neutrons`], correct: 0 },
      },
    ],
  },

  [`${C3}_p2`]: {
    id: `${C3}_p2_devoir`,
    statement: r`On donne : potassium K ($Z=19$, formule K² L⁸ M⁸ N¹) et magnésium Mg ($Z=12$). On dépose un petit morceau de potassium dans une cuve d’eau contenant quelques gouttes de phénolphtaléine (incolore en milieu neutre, rose en milieu basique).`,
    questions: [
      {
        ask: r`À quelle famille appartient le potassium ? Quel ion forme-t-il ?`,
        steps: [r`Il a $1$ électron externe : il est dans la 1ʳᵉ colonne, famille des métaux alcalins.`, r`Il perd cet électron pour avoir la structure du gaz rare précédent : ion K⁺.`],
        check: { options: ['Alcalins ; K⁺', 'Alcalino-terreux ; K²⁺', 'Halogènes ; K⁻', 'Gaz rares ; aucun ion'], correct: 0 },
      },
      {
        ask: r`Écris la formule électronique du magnésium. À quelle famille appartient-il et quel ion forme-t-il ?`,
        steps: [r`$12=2+8+2$ : Mg : K² L⁸ M².`, r`$2$ électrons externes : famille des alcalino-terreux ; il perd $2$ électrons : ion Mg²⁺.`],
        check: { options: ['K² L⁸ M² ; alcalino-terreux ; Mg²⁺', 'K² L⁸ M² ; alcalins ; Mg⁺', 'K² L¹⁰ ; gaz rares ; aucun ion', 'K² L⁸ M² ; alcalino-terreux ; Mg²⁻'], correct: 0 },
      },
      {
        ask: r`Que se passe-t-il dans la cuve ? Écris l’équation de la réaction.`,
        steps: [r`Le potassium réagit violemment avec l’eau : dégagement de dihydrogène et la phénolphtaléine devient rose (solution basique, ions OH⁻).`, r`2 K + 2 H₂O → 2 K⁺ + 2 OH⁻ + H₂.`],
        check: { options: ['Dihydrogène et solution basique (rose) ; 2 K + 2 H₂O → 2 K⁺ + 2 OH⁻ + H₂', 'Dioxygène et solution acide ; K + H₂O → K⁺ + O₂', 'Aucune réaction ; le potassium est inerte', 'Dichlore et solution rose ; 2 K + Cl₂ → 2 KCl'], correct: 0 },
      },
      {
        ask: r`Parmi Li, Na, Ca et K, lequel n’est pas un métal alcalin ?`,
        steps: [r`Li, Na et K ont $1$ électron externe : ce sont des alcalins.`, r`Ca ($Z=20$ : K² L⁸ M⁸ N²) a $2$ électrons externes : c’est un alcalino-terreux.`],
        check: { options: ['Ca', 'Li', 'Na', 'K'], correct: 0 },
      },
    ],
  },

  [`${C3}_p3`]: {
    id: `${C3}_p3_devoir`,
    statement: r`On donne : fluor F ($Z=9$), néon Ne ($Z=10$), sodium Na ($Z=11$), calcium Ca ($Z=20$, il forme l’ion Ca²⁺) et chlore Cl ($Z=17$).`,
    questions: [
      {
        ask: r`Écris la formule électronique du fluor. À quelle famille appartient-il et quel ion forme-t-il ?`,
        steps: [r`$9=2+7$ : F : K² L⁷, soit $7$ électrons externes : famille des halogènes.`, r`Il gagne $1$ électron pour respecter l’octet : ion fluorure F⁻.`],
        check: { options: ['K² L⁷ ; halogènes ; F⁻', 'K² L⁷ ; halogènes ; F⁺', 'K² L⁸ ; gaz rares ; aucun ion', 'K¹ L⁸ ; alcalins ; F⁺'], correct: 0 },
      },
      {
        ask: r`Pourquoi le néon ne forme-t-il pas d’ion ?`,
        steps: [r`$10=2+8$ : Ne : K² L⁸, sa couche externe est saturée (octet).`, r`Il est déjà stable : c’est un gaz rare, chimiquement inerte.`],
        check: { options: ['Sa couche externe est saturée (octet)', 'Il a 1 électron externe', 'Il est trop lourd', 'Il a autant de protons que de neutrons'], correct: 0 },
      },
      {
        ask: r`Donne la formule du composé formé de Na⁺ et F⁻, puis de celui formé de Ca²⁺ et Cl⁻.`,
        steps: [r`Le composé est neutre : $1$ Na⁺ pour $1$ F⁻, formule NaF.`, r`$1$ Ca²⁺ ($+2$) pour $2$ Cl⁻ ($-2$) : formule CaCl₂.`],
        check: { options: ['NaF et CaCl₂', 'NaF₂ et CaCl', 'Na₂F et CaCl₂', 'NaF et Ca₂Cl'], correct: 0 },
      },
      {
        ask: r`Sous quelle forme trouve-t-on le fluor et le néon à l’état de corps simples ?`,
        steps: [r`Les halogènes forment des molécules diatomiques : difluor F₂.`, r`Les gaz rares sont monoatomiques : Ne.`],
        check: { options: ['F₂ (diatomique) et Ne (monoatomique)', 'F (monoatomique) et Ne₂ (diatomique)', 'F₂ et Ne₂', 'F et Ne, tous deux monoatomiques'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Physique, leçon 3 : Équilibre d'un solide soumis à deux puis trois forces (2nde C)
  // ---------------------------------------------------------------------------
  [`${P3}_p1_equilibre_deux_forces_types`]: {
    id: `${P3}_p1_equilibre_deux_forces_types_devoir`,
    statement: r`On prendra $g=9{,}8$ N/kg. Une lampe de masse $1{,}2$ kg est suspendue, immobile, à un fil vertical. La même lampe est ensuite posée sur une table horizontale. Une caisse est immobile sur un plan incliné rugueux : la réaction normale du plan vaut $R_N=12$ N et la force de frottement $f=5$ N.`,
    questions: [
      {
        ask: r`Calcule la tension du fil.`,
        steps: [r`La lampe est en équilibre sous deux forces : son poids et la tension. $\vec P+\vec T=\vec 0$, donc $T=P$.`, r`$T=m\,g=1{,}2\times 9{,}8\approx 11{,}8$ N.`],
        check: { options: [r`$11{,}8$ N`, r`$1{,}2$ N`, r`$8{,}2$ N`, r`$0{,}12$ N`], correct: 0 },
      },
      {
        ask: r`Donne les caractéristiques de la réaction de la table sur la lampe.`,
        steps: [r`Deux forces : $\vec P+\vec R=\vec 0$, même droite d’action et même intensité.`, r`$\vec R$ est verticale, vers le haut, d’intensité $11{,}8$ N.`],
        check: { options: [r`Verticale, vers le haut, $11{,}8$ N`, r`Verticale, vers le bas, $11{,}8$ N`, r`Horizontale, $11{,}8$ N`, r`Verticale, vers le haut, $1{,}2$ N`], correct: 0 },
      },
      {
        ask: r`Calcule l’intensité de la réaction totale du plan incliné sur la caisse.`,
        steps: [r`$\vec R=\vec R_N+\vec f$, avec $\vec R_N\perp\vec f$.`, r`$R=\sqrt{12^2+5^2}=\sqrt{144+25}=\sqrt{169}=13$ N.`],
        check: { options: [r`$13$ N`, r`$17$ N`, r`$7$ N`, r`$169$ N`], correct: 0 },
      },
      {
        ask: r`Un cône est posé en équilibre sur sa pointe. De quel type d’équilibre s’agit-il ?`,
        steps: [r`Au moindre écart, le cône tombe et ne revient pas à sa position.`, r`C’est un équilibre instable.`],
        check: { options: ['Instable', 'Stable', 'Indifférent', 'Ce n’est pas un équilibre'], correct: 0 },
      },
    ],
  },

  [`${P3}_p2_equilibre_trois_forces_statique`]: {
    id: `${P3}_p2_equilibre_trois_forces_statique_devoir`,
    statement: r`Un chariot de masse $m=3{,}0$ kg est maintenu immobile sur un plan incliné parfaitement lisse, faisant un angle $\alpha=30°$ avec l’horizontale, par un câble parallèle au plan. On prendra $g=10$ N/kg, $\sin 30°=0{,}5$ et $\cos 30°\approx 0{,}866$.`,
    questions: [
      {
        ask: r`Quelles forces s’exercent sur le chariot ? Quelles conditions vérifient-elles ?`,
        steps: [r`Trois forces : le poids $\vec P$, la tension du câble $\vec T$ et la réaction du plan $\vec R$ (perpendiculaire au plan, car il est lisse).`, r`À l’équilibre : elles sont coplanaires, leurs droites d’action sont concourantes et $\vec P+\vec T+\vec R=\vec 0$.`],
        check: { options: ['P, T, R : coplanaires, concourantes, somme nulle', 'P, T, R, f : somme nulle', 'P et T seulement : même droite d’action', 'P, T, R : parallèles et de même intensité'], correct: 0 },
      },
      {
        ask: r`Calcule la tension du câble.`,
        steps: [r`Projection sur l’axe parallèle au plan : $T-m\,g\,\sin\alpha=0$.`, r`$T=3{,}0\times 10\times 0{,}5=15$ N.`],
        check: { options: [r`$15$ N`, r`$26$ N`, r`$30$ N`, r`$1{,}5$ N`], correct: 0 },
      },
      {
        ask: r`Calcule la réaction du plan.`,
        steps: [r`Projection sur l’axe perpendiculaire au plan : $R-m\,g\,\cos\alpha=0$.`, r`$R=30\times 0{,}866\approx 26$ N.`],
        check: { options: [r`$26$ N`, r`$15$ N`, r`$30$ N`, r`$35$ N`], correct: 0 },
      },
      {
        ask: r`On remplace le câble par un ressort de raideur $k=300$ N/m, parallèle au plan. De combien s’allonge-t-il ?`,
        steps: [r`Le ressort doit exercer la même force : $T=15$ N.`, r`$x=\dfrac{T}{k}=\dfrac{15}{300}=0{,}05$ m $=5$ cm.`],
        check: { options: [r`$5$ cm`, r`$20$ cm`, r`$0{,}5$ cm`, r`$8{,}7$ cm`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Chimie, leçon 4 : Ions et molécules (2nde C)
  // ---------------------------------------------------------------------------
  [`${C4}_p1`]: {
    id: `${C4}_p1_devoir`,
    statement: r`On donne : lithium Li ($Z=3$), soufre S ($Z=16$) et calcium Ca ($Z=20$, formule K² L⁸ M⁸ N²). Gaz rares : hélium ($Z=2$, K²) et argon ($Z=18$, K² L⁸ M⁸).`,
    questions: [
      {
        ask: r`Quel ion forme le lithium ? Quelle règle respecte-t-il ?`,
        steps: [r`Li : K² L¹. En perdant son électron externe, il obtient la structure K² de l’hélium.`, r`Il forme l’ion Li⁺ et respecte la règle du duet.`],
        check: { options: ['Li⁺ ; règle du duet', 'Li⁻ ; règle de l’octet', 'Li³⁺ ; règle du duet', 'Li⁺ ; règle de l’octet'], correct: 0 },
      },
      {
        ask: r`Quel ion forme le soufre ? Quelle est sa formule électronique ?`,
        steps: [r`S : K² L⁸ M⁶. Il gagne $2$ électrons pour avoir $8$ électrons externes.`, r`Ion sulfure S²⁻ : K² L⁸ M⁸, la structure de l’argon.`],
        check: { options: ['S²⁻ ; K² L⁸ M⁸', 'S²⁺ ; K² L⁸ M⁴', 'S⁶⁺ ; K² L⁸', 'S⁻ ; K² L⁸ M⁷'], correct: 0 },
      },
      {
        ask: r`Combien d’électrons possèdent l’ion S²⁻ et l’ion Ca²⁺ ?`,
        steps: [r`S²⁻ : $16+2=18$ électrons.`, r`Ca²⁺ : $20-2=18$ électrons. Les deux ont la structure de l’argon.`],
        check: { options: ['18 et 18', '14 et 22', '18 et 22', '16 et 20'], correct: 0 },
      },
      {
        ask: r`Combien de protons contient le noyau de l’ion S²⁻ ? Justifie.`,
        steps: [r`Lors de la formation d’un ion, seul le cortège électronique change ; le noyau n’est pas modifié.`, r`L’ion S²⁻ garde $16$ protons.`],
        check: { options: ['16', '18', '14', '32'], correct: 0 },
      },
    ],
  },

  [`${C4}_p2`]: {
    id: `${C4}_p2_devoir`,
    statement: r`Un composé ionique est électriquement neutre. On donne les ions : ammonium NH₄⁺, chlorure Cl⁻, aluminium Al³⁺, sulfate SO₄²⁻, calcium Ca²⁺, phosphate PO₄³⁻, magnésium Mg²⁺ et nitrate NO₃⁻.`,
    questions: [
      {
        ask: r`Donne la formule et le nom du composé formé des ions NH₄⁺ et Cl⁻.`,
        steps: [r`Charges $+1$ et $-1$ : un ion de chaque.`, r`NH₄Cl : chlorure d’ammonium.`],
        check: { options: ['NH₄Cl, chlorure d’ammonium', 'NH₄Cl₂, chlorure d’ammonium', '(NH₄)₂Cl, ammoniac', 'NH₃Cl, chlorure d’azote'], correct: 0 },
      },
      {
        ask: r`Donne la formule du sulfate d’aluminium.`,
        steps: [r`Il faut autant de charges $+$ que de charges $-$ : $2\times(+3)=+6$ et $3\times(-2)=-6$.`, r`Formule : Al₂(SO₄)₃.`],
        check: { options: ['Al₂(SO₄)₃', 'AlSO₄', 'Al₃(SO₄)₂', 'Al(SO₄)₃'], correct: 0 },
      },
      {
        ask: r`Donne la formule du phosphate de calcium.`,
        steps: [r`$3\times(+2)=+6$ et $2\times(-3)=-6$.`, r`Formule : Ca₃(PO₄)₂.`],
        check: { options: ['Ca₃(PO₄)₂', 'CaPO₄', 'Ca₂(PO₄)₃', 'Ca(PO₄)₂'], correct: 0 },
      },
      {
        ask: r`Donne la formule du nitrate de magnésium et vérifie son électroneutralité.`,
        steps: [r`Mg²⁺ porte $+2$ ; il faut deux ions NO₃⁻ ($-1$ chacun).`, r`Mg(NO₃)₂ : $+2+2\times(-1)=0$.`],
        check: { options: ['Mg(NO₃)₂', 'MgNO₃', 'Mg₂NO₃', 'Mg₂(NO₃)₃'], correct: 0 },
      },
    ],
  },

  [`${C4}_p3`]: {
    id: `${C4}_p3_devoir`,
    statement: r`On donne : hydrogène H ($Z=1$), azote N ($Z=7$), oxygène O ($Z=8$) et chlore Cl ($Z=17$). On étudie les molécules d’ammoniac NH₃, de dioxygène O₂ et de chlorure d’hydrogène HCl.`,
    questions: [
      {
        ask: r`Combien de liaisons covalentes l’atome d’azote doit-il former ? Justifie.`,
        steps: [r`N : K² L⁵, il a $5$ électrons externes et il lui en manque $3$ pour l’octet.`, r`Il met en commun $3$ électrons : sa valence est $3$, il forme $3$ liaisons.`],
        check: { options: ['3', '5', '1', '8'], correct: 0 },
      },
      {
        ask: r`Décris la représentation de Lewis de NH₃ et sa géométrie.`,
        steps: [r`L’azote est lié à $3$ atomes H par $3$ liaisons simples et garde $1$ doublet non liant.`, r`Les $4$ doublets se repoussent : la molécule est pyramidale.`],
        check: { options: ['3 liaisons N–H, 1 doublet non liant, pyramidale', '3 liaisons N–H, aucun doublet non liant, plane', '3 liaisons N–H, 2 doublets non liants, coudée', '1 liaison triple, linéaire'], correct: 0 },
      },
      {
        ask: r`Quel type de liaison relie les deux atomes de la molécule O₂ ? Combien de doublets non liants porte chaque atome ?`,
        steps: [r`O : K² L⁶, il lui manque $2$ électrons : les deux atomes mettent en commun $2$ paires, c’est une liaison double.`, r`Chaque O garde $2$ doublets non liants ($2+2\times 2=6$ électrons externes au départ).`],
        check: { options: ['Liaison double ; 2 doublets non liants chacun', 'Liaison simple ; 3 doublets non liants chacun', 'Liaison triple ; 1 doublet non liant chacun', 'Liaison double ; aucun doublet non liant'], correct: 0 },
      },
      {
        ask: r`Décris la représentation de Lewis de HCl.`,
        steps: [r`H (valence $1$) et Cl (K² L⁸ M⁷, valence $1$) forment une liaison simple H–Cl.`, r`Le chlore garde $3$ doublets non liants ; l’hydrogène respecte le duet.`],
        check: { options: ['Liaison simple, 3 doublets non liants sur Cl', 'Liaison double, 2 doublets non liants sur Cl', 'Liaison simple, aucun doublet non liant', 'Liaison ionique H⁺ Cl⁻'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Physique, leçon 4 : Principe de l'inertie (2nde C)
  // ---------------------------------------------------------------------------
  [`${P4}_p1_systemes_principe_inertie_mouvements`]: {
    id: `${P4}_p1_systemes_principe_inertie_mouvements_devoir`,
    statement: r`Un palet autoporteur glisse sur une table à coussin d’air horizontale, dans le référentiel terrestre (considéré comme galiléen). On enregistre la position de son centre d’inertie G toutes les $\tau=50$ ms : les points sont alignés et régulièrement espacés de $1{,}5$ cm. Le palet tourne aussi sur lui-même.`,
    questions: [
      {
        ask: r`Le palet est-il un système pseudo-isolé ? Justifie.`,
        steps: [r`Il est soumis à son poids $\vec P$ et à la réaction $\vec R$ du coussin d’air (frottements négligeables).`, r`Ces deux forces se compensent : $\vec P+\vec R=\vec 0$. Le palet est pseudo-isolé.`],
        check: { options: [r`Oui : $\vec P+\vec R=\vec 0$`, r`Non : il est soumis à son poids`, r`Oui : il n’est soumis à aucune force`, r`Non : il tourne sur lui-même`], correct: 0 },
      },
      {
        ask: r`Quel est le mouvement de G ? Calcule sa vitesse.`,
        steps: [r`Points alignés et équidistants : mouvement rectiligne uniforme, comme le prévoit le principe de l’inertie.`, r`$v=\dfrac{0{,}015}{0{,}050}=0{,}30$ m/s.`],
        check: { options: [r`Rectiligne uniforme, $0{,}30$ m/s`, r`Rectiligne uniforme, $0{,}075$ m/s`, r`Rectiligne accéléré, $0{,}30$ m/s`, r`Circulaire uniforme, $0{,}30$ m/s`], correct: 0 },
      },
      {
        ask: r`Un point situé au bord du palet a-t-il aussi un mouvement rectiligne ?`,
        steps: [r`Seul le centre d’inertie G a un mouvement rectiligne uniforme (mouvement d’ensemble).`, r`Le point du bord tourne aussi autour de G (mouvement propre) : sa trajectoire est courbe.`],
        check: { options: ['Non : sa trajectoire est courbe', 'Oui : tous les points vont en ligne droite', 'Oui : il est immobile', 'Non : il est immobile'], correct: 0 },
      },
      {
        ask: r`Quelle distance G parcourt-il en $5$ s ?`,
        steps: [r`Le mouvement est uniforme : $d=v\,\Delta t$.`, r`$d=0{,}30\times 5=1{,}5$ m.`],
        check: { options: [r`$1{,}5$ m`, r`$0{,}06$ m`, r`$7{,}5$ m`, r`$15$ m`], correct: 0 },
      },
    ],
  },

  [`${P4}_p2_determination_centre_inertie_barycentre`]: {
    id: `${P4}_p2_determination_centre_inertie_barycentre_devoir`,
    statement: r`Deux petites billes A et B, de masses $m_A=300$ g et $m_B=900$ g, sont reliées par une tige de masse négligeable de longueur $AB=60$ cm. Par ailleurs, une barre de longueur $1{,}2$ m, de masse négligeable, porte une masse de $15$ kg à son extrémité gauche et une masse de $5$ kg à son extrémité droite.`,
    questions: [
      {
        ask: r`À quelle distance de A se trouve le centre d’inertie G du système {A, B} ?`,
        steps: [r`$m_A\,\overrightarrow{GA}+m_B\,\overrightarrow{GB}=\vec 0$ donne $AG=\dfrac{m_B}{m_A+m_B}\times AB$.`, r`$AG=\dfrac{900}{1\,200}\times 60=45$ cm.`],
        check: { options: [r`$45$ cm`, r`$15$ cm`, r`$30$ cm`, r`$20$ cm`], correct: 0 },
      },
      {
        ask: r`Où serait G si les deux billes avaient la même masse ?`,
        steps: [r`Avec $m_A=m_B$, $\overrightarrow{GA}+\overrightarrow{GB}=\vec 0$.`, r`G est le milieu de $[AB]$.`],
        check: { options: [r`Au milieu de $[AB]$`, r`En A`, r`En B`, r`Hors du segment $[AB]$`], correct: 0 },
      },
      {
        ask: r`Où se trouve le centre d’inertie d’une plaque rectangulaire homogène ?`,
        steps: [r`Pour un solide homogène, G est au centre de symétrie.`, r`Celui d’un rectangle est le point d’intersection de ses diagonales.`],
        check: { options: ['À l’intersection des diagonales', 'À un sommet', 'Au milieu d’un côté', 'Hors de la plaque'], correct: 0 },
      },
      {
        ask: r`À quelle distance de l’extrémité gauche faut-il placer l’appui pour que la barre reste horizontale ?`,
        steps: [r`L’appui doit être sous le centre d’inertie : $x=\dfrac{5}{15+5}\times 1{,}2$ depuis la gauche.`, r`$x=0{,}30$ m (plus près de la masse la plus lourde).`],
        check: { options: [r`$0{,}30$ m`, r`$0{,}90$ m`, r`$0{,}60$ m`, r`$0{,}40$ m`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Chimie, leçon 5 : Mole et grandeurs molaires (2nde C)
  // ---------------------------------------------------------------------------
  [`${C5}_p1`]: {
    id: `${C5}_p1_devoir`,
    statement: r`Constante d’Avogadro : $N_A=6{,}02\times 10^{23}$ mol⁻¹. Un clou contient $0{,}25$ mol d’atomes de fer. Un flacon contient $9{,}03\times 10^{23}$ molécules de dioxygène. Un verre contient $3{,}0$ mol de molécules d’eau H₂O.`,
    questions: [
      {
        ask: r`Combien d’atomes de fer contient le clou ?`,
        steps: [r`$N=n\times N_A=0{,}25\times 6{,}02\times 10^{23}$.`, r`$N\approx 1{,}5\times 10^{23}$ atomes.`],
        check: { options: [r`$1{,}5\times 10^{23}$`, r`$2{,}4\times 10^{24}$`, r`$6{,}02\times 10^{23}$`, r`$4{,}2\times 10^{-25}$`], correct: 0 },
      },
      {
        ask: r`Quelle quantité de dioxygène contient le flacon ?`,
        steps: [r`$n=\dfrac{N}{N_A}=\dfrac{9{,}03\times 10^{23}}{6{,}02\times 10^{23}}$.`, r`$n=1{,}5$ mol.`],
        check: { options: [r`$1{,}5$ mol`, r`$0{,}67$ mol`, r`$5{,}4\times 10^{47}$ mol`, r`$3{,}0$ mol`], correct: 0 },
      },
      {
        ask: r`Combien d’atomes d’hydrogène contient le verre d’eau ?`,
        steps: [r`Chaque molécule H₂O contient $2$ atomes H : $n(\text{H})=2\times 3{,}0=6{,}0$ mol.`, r`$N(\text{H})=6{,}0\times 6{,}02\times 10^{23}\approx 3{,}6\times 10^{24}$ atomes.`],
        check: { options: [r`$3{,}6\times 10^{24}$`, r`$1{,}8\times 10^{24}$`, r`$6{,}0\times 10^{23}$`, r`$5{,}4\times 10^{24}$`], correct: 0 },
      },
      {
        ask: r`Quelle est l’unité de $N_A$ ? Pourquoi ?`,
        steps: [r`$N_A=\dfrac{N}{n}$ : un nombre (sans unité) divisé par une quantité en mol.`, r`Son unité est donc mol⁻¹ (nombre d’entités par mole).`],
        check: { options: ['mol⁻¹', 'mol', 'g/mol', 'Elle n’a pas d’unité'], correct: 0 },
      },
    ],
  },

  [`${C5}_p2`]: {
    id: `${C5}_p2_devoir`,
    statement: r`Masses molaires atomiques : $M(\text{H})=1$ g/mol ; $M(\text{C})=12$ g/mol ; $M(\text{O})=16$ g/mol ; $M(\text{Ca})=40$ g/mol.`,
    questions: [
      {
        ask: r`Calcule la masse molaire du dioxyde de carbone CO₂.`,
        steps: [r`$M(\text{CO}_2)=M(\text{C})+2\,M(\text{O})=12+2\times 16$.`, r`$M=44$ g/mol.`],
        check: { options: [r`$44$ g/mol`, r`$28$ g/mol`, r`$40$ g/mol`, r`$60$ g/mol`], correct: 0 },
      },
      {
        ask: r`Calcule la masse molaire du glucose C₆H₁₂O₆.`,
        steps: [r`$M=6\times 12+12\times 1+6\times 16=72+12+96$.`, r`$M=180$ g/mol.`],
        check: { options: [r`$180$ g/mol`, r`$29$ g/mol`, r`$168$ g/mol`, r`$192$ g/mol`], correct: 0 },
      },
      {
        ask: r`Quelle quantité de matière contient un sachet de $90$ g de glucose ?`,
        steps: [r`$n=\dfrac{m}{M}=\dfrac{90}{180}$.`, r`$n=0{,}50$ mol.`],
        check: { options: [r`$0{,}50$ mol`, r`$2{,}0$ mol`, r`$16\,200$ mol`, r`$0{,}20$ mol`], correct: 0 },
      },
      {
        ask: r`Quelle masse de carbonate de calcium CaCO₃ faut-il peser pour avoir $0{,}30$ mol ?`,
        steps: [r`$M(\text{CaCO}_3)=40+12+3\times 16=100$ g/mol.`, r`$m=n\times M=0{,}30\times 100=30$ g.`],
        check: { options: [r`$30$ g`, r`$0{,}003$ g`, r`$333$ g`, r`$20{,}4$ g`], correct: 0 },
      },
    ],
  },

  [`${C5}_p3`]: {
    id: `${C5}_p3_devoir`,
    statement: r`Volume molaire : $V_m=22{,}4$ L/mol dans les CNTP et $V_m=24$ L/mol dans les conditions du laboratoire. Densité d’un gaz par rapport à l’air : $d=\dfrac{M}{29}$. Données : $M(\text{N})=14$ g/mol ; $M(\text{O})=16$ g/mol ; $M(\text{Cl})=35{,}5$ g/mol.`,
    questions: [
      {
        ask: r`Quelle quantité de matière contient un flacon de $6{,}72$ L de dioxygène dans les CNTP ?`,
        steps: [r`$n=\dfrac{V}{V_m}=\dfrac{6{,}72}{22{,}4}$.`, r`$n=0{,}30$ mol.`],
        check: { options: [r`$0{,}30$ mol`, r`$3{,}3$ mol`, r`$0{,}28$ mol`, r`$150$ mol`], correct: 0 },
      },
      {
        ask: r`Quel volume occupent $0{,}25$ mol de diazote N₂ dans les conditions du laboratoire ?`,
        steps: [r`$V=n\times V_m=0{,}25\times 24$.`, r`$V=6{,}0$ L. (D’après la loi d’Avogadro-Ampère, $0{,}25$ mol de n’importe quel gaz occuperaient ce même volume.)`],
        check: { options: [r`$6{,}0$ L`, r`$5{,}6$ L`, r`$96$ L`, r`$0{,}010$ L`], correct: 0 },
      },
      {
        ask: r`Calcule la densité du dichlore Cl₂. Où s’accumule-t-il en cas de fuite ?`,
        steps: [r`$M(\text{Cl}_2)=2\times 35{,}5=71$ g/mol, donc $d=\dfrac{71}{29}\approx 2{,}45$.`, r`$d>1$ : le dichlore est plus lourd que l’air, il s’accumule au sol.`],
        check: { options: [r`$d\approx 2{,}45$ ; au sol`, r`$d\approx 1{,}22$ ; au sol`, r`$d\approx 2{,}45$ ; au plafond`, r`$d\approx 0{,}41$ ; au plafond`], correct: 0 },
      },
      {
        ask: r`Un gaz a une densité $d=1{,}10$ par rapport à l’air. Calcule sa masse molaire. Parmi N₂, O₂ et Cl₂, lequel est-ce ?`,
        steps: [r`$M=29\times d=29\times 1{,}10\approx 31{,}9$ g/mol, soit environ $32$ g/mol.`, r`$M(\text{O}_2)=2\times 16=32$ g/mol : c’est le dioxygène.`],
        check: { options: [r`$32$ g/mol : O₂`, r`$28$ g/mol : N₂`, r`$71$ g/mol : Cl₂`, r`$26$ g/mol : N₂`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Physique, leçon 5 : Équilibre d'un solide mobile autour d'un axe fixe (2nde C)
  // ---------------------------------------------------------------------------
  [`${P5}_p1_effet_rotation_moment_force`]: {
    id: `${P5}_p1_effet_rotation_moment_force_devoir`,
    statement: r`Un mécanicien serre un écrou avec une clé : il exerce une force de $80$ N perpendiculaire au manche, à $0{,}45$ m de l’axe de l’écrou. Un apprenti utilise une clé plus courte et exerce sa force perpendiculairement à $0{,}30$ m de l’axe.`,
    questions: [
      {
        ask: r`Calcule le moment de la force du mécanicien par rapport à l’axe de l’écrou.`,
        steps: [r`$\mathcal M=F\times d$, où $d$ est le bras de levier (distance de l’axe à la droite d’action).`, r`$\mathcal M=80\times 0{,}45=36$ N·m.`],
        check: { options: [r`$36$ N·m`, r`$177$ N·m`, r`$80$ N·m`, r`$3{,}6$ N·m`], correct: 0 },
      },
      {
        ask: r`Quelle force l’apprenti doit-il exercer pour obtenir le même moment ?`,
        steps: [r`$F'\times 0{,}30=36$.`, r`$F'=\dfrac{36}{0{,}30}=120$ N : plus le bras de levier est court, plus il faut forcer.`],
        check: { options: [r`$120$ N`, r`$53$ N`, r`$10{,}8$ N`, r`$80$ N`], correct: 0 },
      },
      {
        ask: r`Le mécanicien tire maintenant sur la clé dans l’axe du manche, vers l’écrou. Que vaut le moment ?`,
        steps: [r`La droite d’action de la force passe alors par l’axe de rotation.`, r`Le bras de levier est nul : $\mathcal M=0$, la force ne fait pas tourner l’écrou.`],
        check: { options: [r`$0$ N·m`, r`$36$ N·m`, r`$-36$ N·m`, r`$80$ N·m`], correct: 0 },
      },
      {
        ask: r`Pour desserrer, il fait tourner la clé dans l’autre sens. Que devient le signe du moment ?`,
        steps: [r`Le moment est une grandeur algébrique : on choisit un sens positif de rotation.`, r`Une force qui fait tourner dans le sens opposé a un moment de signe opposé.`],
        check: { options: ['Il change de signe', 'Il garde le même signe', 'Il devient nul', 'Il double'], correct: 0 },
      },
    ],
  },

  [`${P5}_p2_theoreme_moments_conditions_generales`]: {
    id: `${P5}_p2_theoreme_moments_conditions_generales_devoir`,
    statement: r`1) Sur une balançoire à bascule horizontale, Awa ($30$ kg) est assise à $2{,}4$ m de l’axe et Yao ($45$ kg) de l’autre côté. 2) Une tenaille a des poignées de $30$ cm et des mâchoires de $3$ cm à partir de l’axe ; on serre les poignées avec une force de $150$ N perpendiculaire. 3) Une barrière homogène de $4$ m, de poids $80$ N, tourne autour d’un axe situé à une extrémité ; un contrepoids, placé de l’autre côté de l’axe à $0{,}50$ m, la maintient horizontale.`,
    questions: [
      {
        ask: r`À quelle distance de l’axe Yao doit-il s’asseoir pour équilibrer la balançoire ?`,
        steps: [r`Théorème des moments : $m_A\,g\times 2{,}4=m_Y\,g\times d$ (le $g$ se simplifie).`, r`$d=\dfrac{30\times 2{,}4}{45}=1{,}6$ m.`],
        check: { options: [r`$1{,}6$ m`, r`$3{,}6$ m`, r`$2{,}4$ m`, r`$1{,}2$ m`], correct: 0 },
      },
      {
        ask: r`Quelle force les mâchoires exercent-elles sur l’objet serré ?`,
        steps: [r`Moments égaux : $150\times 30=F\times 3$.`, r`$F=1\,500$ N : la tenaille multiplie la force par $10$.`],
        check: { options: [r`$1\,500$ N`, r`$15$ N`, r`$450$ N`, r`$4\,500$ N`], correct: 0 },
      },
      {
        ask: r`Quelle force le contrepoids doit-il exercer ?`,
        steps: [r`Le poids s’applique au milieu de la barrière, à $2$ m de l’axe : moment $80\times 2=160$ N·m.`, r`$F\times 0{,}50=160$, donc $F=320$ N.`],
        check: { options: [r`$320$ N`, r`$160$ N`, r`$80$ N`, r`$640$ N`], correct: 0 },
      },
      {
        ask: r`Quelles sont les deux conditions d’équilibre d’un solide mobile autour d’un axe fixe ?`,
        steps: [r`La somme vectorielle des forces (y compris la réaction de l’axe) est nulle.`, r`La somme algébrique des moments par rapport à l’axe est nulle.`],
        check: { options: ['Somme des forces nulle et somme des moments nulle', 'Somme des moments nulle seulement', 'Toutes les forces de même intensité', 'Somme des forces égale au poids'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Chimie, leçon 6 : Équation-bilan d'une réaction chimique (2nde C)
  // ---------------------------------------------------------------------------
  [`${C6}_p1`]: {
    id: `${C6}_p1_devoir`,
    statement: r`1) L’aluminium brûle dans le dioxygène pour donner de l’alumine Al₂O₃. 2) On brûle du propane C₃H₈ dans le dioxygène ; il se forme du dioxyde de carbone et de l’eau. On mélange $2{,}0$ mol de propane et $8{,}0$ mol de dioxygène.`,
    questions: [
      {
        ask: r`Équilibre l’équation : … Al + … O₂ → … Al₂O₃.`,
        steps: [r`Pour les O : $2\times 3=3\times 2$, donc $3$ O₂ et $2$ Al₂O₃.`, r`$2$ Al₂O₃ contiennent $4$ Al : 4 Al + 3 O₂ → 2 Al₂O₃.`],
        check: { options: ['4 Al + 3 O₂ → 2 Al₂O₃', '2 Al + 3 O₂ → Al₂O₃', '2 Al + O₂ → Al₂O₃', '4 Al + 6 O₂ → 2 Al₂O₃'], correct: 0 },
      },
      {
        ask: r`Équilibre l’équation de combustion du propane.`,
        steps: [r`$3$ C donnent $3$ CO₂ ; $8$ H donnent $4$ H₂O.`, r`O à droite : $3\times 2+4=10$, soit $5$ O₂ : C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O.`],
        check: { options: ['C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', 'C₃H₈ + 3 O₂ → 3 CO₂ + 4 H₂O', 'C₃H₈ + 5 O₂ → 3 CO₂ + 8 H₂O', 'C₃H₈ + 7 O₂ → 3 CO₂ + 4 H₂O'], correct: 0 },
      },
      {
        ask: r`Quel est le réactif limitant ? Quelle quantité de l’autre réactif reste-t-il ?`,
        steps: [r`Pour brûler $2{,}0$ mol de propane, il faudrait $5\times 2{,}0=10$ mol de O₂ ; on n’en a que $8{,}0$ : O₂ est limitant.`, r`Propane consommé : $\dfrac{8{,}0}{5}=1{,}6$ mol ; il reste $2{,}0-1{,}6=0{,}4$ mol de propane.`],
        check: { options: [r`O₂ ; il reste $0{,}4$ mol de propane`, r`Propane ; il reste $6{,}0$ mol de O₂`, r`O₂ ; il reste $1{,}6$ mol de propane`, r`Aucun : le mélange est stœchiométrique`], correct: 0 },
      },
      {
        ask: r`Quelle quantité de dioxyde de carbone se forme ?`,
        steps: [r`$1$ mol de propane donne $3$ mol de CO₂.`, r`$n(\text{CO}_2)=3\times 1{,}6=4{,}8$ mol.`],
        check: { options: [r`$4{,}8$ mol`, r`$6{,}0$ mol`, r`$2{,}4$ mol`, r`$1{,}6$ mol`], correct: 0 },
      },
    ],
  },

  [`${C6}_p2`]: {
    id: `${C6}_p2_devoir`,
    statement: r`1) On brûle $4{,}8$ g de magnésium dans $3{,}2$ g de dioxygène : 2 Mg + O₂ → 2 MgO ; les deux réactifs disparaissent entièrement. 2) On brûle $4$ L de propane gazeux : C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O (eau liquide) ; tous les volumes de gaz sont mesurés dans les mêmes conditions. L’air contient $20\,\%$ de dioxygène en volume.`,
    questions: [
      {
        ask: r`Quelle masse d’oxyde de magnésium obtient-on ? Quelle loi utilises-tu ?`,
        steps: [r`Loi de Lavoisier : la masse des produits est égale à la masse des réactifs consommés.`, r`$m(\text{MgO})=4{,}8+3{,}2=8{,}0$ g.`],
        check: { options: [r`$8{,}0$ g ; loi de Lavoisier`, r`$1{,}6$ g ; loi de Lavoisier`, r`$16$ g ; loi d’Avogadro`, r`$4{,}8$ g ; conservation des éléments`], correct: 0 },
      },
      {
        ask: r`Quel volume de dioxygène faut-il pour brûler le propane ?`,
        steps: [r`Pour des gaz dans les mêmes conditions, les volumes sont proportionnels aux quantités de matière.`, r`$V(\text{O}_2)=5\times 4=20$ L.`],
        check: { options: [r`$20$ L`, r`$4$ L`, r`$0{,}8$ L`, r`$12$ L`], correct: 0 },
      },
      {
        ask: r`Quel volume d’air faut-il prélever ?`,
        steps: [r`$20\,\%$ du volume d’air doit valoir $20$ L : $0{,}20\times V_{\text{air}}=20$.`, r`$V_{\text{air}}=100$ L.`],
        check: { options: [r`$100$ L`, r`$4$ L`, r`$24$ L`, r`$400$ L`], correct: 0 },
      },
      {
        ask: r`Quel volume de dioxyde de carbone se forme ?`,
        steps: [r`$1$ volume de propane donne $3$ volumes de CO₂.`, r`$V(\text{CO}_2)=3\times 4=12$ L.`],
        check: { options: [r`$12$ L`, r`$4$ L`, r`$16$ L`, r`$20$ L`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Physique, leçon 6 : Quantité de mouvement (2nde C)
  // ---------------------------------------------------------------------------
  [`${P6}_p1_vecteur_quantite_mouvement_solide_systeme`]: {
    id: `${P6}_p1_vecteur_quantite_mouvement_solide_systeme_devoir`,
    statement: r`1) Un ballon de $450$ g est frappé à $72$ km/h. 2) Sur un même axe orienté, un chariot A ($4{,}0$ kg) roule à $v_A=+3{,}0$ m/s et un chariot B ($2{,}0$ kg) roule à $v_B=-5{,}0$ m/s.`,
    questions: [
      {
        ask: r`Calcule la quantité de mouvement du ballon.`,
        steps: [r`$m=0{,}450$ kg et $v=\dfrac{72}{3{,}6}=20$ m/s.`, r`$p=m\,v=0{,}450\times 20=9{,}0$ kg·m/s.`],
        check: { options: [r`$9{,}0$ kg·m/s`, r`$32\,400$ kg·m/s`, r`$32{,}4$ kg·m/s`, r`$0{,}9$ kg·m/s`], correct: 0 },
      },
      {
        ask: r`Quelles sont la direction et le sens du vecteur quantité de mouvement du ballon ?`,
        steps: [r`$\vec p=m\,\vec v$ avec $m>0$.`, r`$\vec p$ a la même direction et le même sens que le vecteur-vitesse.`],
        check: { options: ['Ceux du vecteur-vitesse', 'Toujours verticale, vers le bas', 'Opposés au vecteur-vitesse', 'Perpendiculaires au vecteur-vitesse'], correct: 0 },
      },
      {
        ask: r`Calcule la quantité de mouvement totale du système {A, B}.`,
        steps: [r`$p=m_A\,v_A+m_B\,v_B=4{,}0\times 3{,}0+2{,}0\times(-5{,}0)$.`, r`$p=12-10=+2{,}0$ kg·m/s.`],
        check: { options: [r`$+2{,}0$ kg·m/s`, r`$+22$ kg·m/s`, r`$-2{,}0$ kg·m/s`, r`$0$ kg·m/s`], correct: 0 },
      },
      {
        ask: r`Déduis-en la vitesse du centre d’inertie G du système.`,
        steps: [r`$\vec p=M\,\vec v_G$ avec $M=4{,}0+2{,}0=6{,}0$ kg.`, r`$v_G=\dfrac{2{,}0}{6{,}0}\approx+0{,}33$ m/s.`],
        check: { options: [r`$0{,}33$ m/s`, r`$3{,}0$ m/s`, r`$12$ m/s`, r`$-1{,}0$ m/s`], correct: 0 },
      },
    ],
  },

  [`${P6}_p2_conservation_quantite_mouvement_applications`]: {
    id: `${P6}_p2_conservation_quantite_mouvement_applications_devoir`,
    statement: r`1) Un fusil de $4{,}0$ kg, initialement immobile, tire horizontalement une balle de $20$ g à $400$ m/s. 2) Deux patineurs immobiles, A ($60$ kg) et B ($40$ kg), se repoussent sur une glace sans frottement ; B part à $1{,}2$ m/s. 3) Un camion de $3\,000$ kg roulant à $54$ km/h heurte une voiture immobile de $1\,000$ kg et reste accroché à elle.`,
    questions: [
      {
        ask: r`À quelle condition la quantité de mouvement d’un système se conserve-t-elle ?`,
        steps: [r`Il faut que le système soit isolé ou pseudo-isolé : la somme des forces extérieures est nulle.`, r`Alors $\vec p_{\text{avant}}=\vec p_{\text{après}}$.`],
        check: { options: ['Le système est isolé ou pseudo-isolé', 'Le système est immobile', 'Les vitesses sont constantes', 'Les masses sont égales'], correct: 0 },
      },
      {
        ask: r`Calcule la vitesse de recul du fusil.`,
        steps: [r`Avant le tir : $\vec p=\vec 0$. Après : $m\,\vec v+M\,\vec V=\vec 0$.`, r`$V=\dfrac{0{,}020\times 400}{4{,}0}=2{,}0$ m/s, en sens opposé à la balle.`],
        check: { options: [r`$2{,}0$ m/s, sens opposé à la balle`, r`$2{,}0$ m/s, même sens que la balle`, r`$80$ m/s, sens opposé`, r`$0{,}20$ m/s, sens opposé`], correct: 0 },
      },
      {
        ask: r`Quelle est la vitesse du patineur A ?`,
        steps: [r`$m_A\,\vec v_A+m_B\,\vec v_B=\vec 0$.`, r`$v_A=\dfrac{40\times 1{,}2}{60}=0{,}80$ m/s, en sens opposé à B.`],
        check: { options: [r`$0{,}80$ m/s, sens opposé à B`, r`$1{,}8$ m/s, sens opposé à B`, r`$1{,}2$ m/s, même sens que B`, r`$0{,}80$ m/s, même sens que B`], correct: 0 },
      },
      {
        ask: r`Calcule la vitesse de l’ensemble {camion + voiture} juste après le choc.`,
        steps: [r`$54$ km/h $=15$ m/s. Conservation : $3\,000\times 15=(3\,000+1\,000)\times v$.`, r`$v=\dfrac{45\,000}{4\,000}=11{,}25$ m/s, soit environ $40{,}5$ km/h.`],
        check: { options: [r`$11{,}25$ m/s`, r`$15$ m/s`, r`$45$ m/s`, r`$3{,}75$ m/s`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Chimie, leçon 7 : Le chlorure de sodium solide (2nde C)
  // ---------------------------------------------------------------------------
  [`${C7}_p1`]: {
    id: `${C7}_p1_devoir`,
    statement: r`Dans la maille cubique du chlorure de sodium, les ions Cl⁻ occupent les $8$ sommets et les centres des $6$ faces ; les ions Na⁺ occupent les milieux des $12$ arêtes et le centre du cube. Rayons ioniques : $r(\text{Na}^+)=0{,}095$ nm et $r(\text{Cl}^-)=0{,}181$ nm ; les ions Na⁺ et Cl⁻ voisins sont en contact le long des arêtes.`,
    questions: [
      {
        ask: r`Quelle fraction d’un ion appartient à la maille s’il est placé à un sommet, au milieu d’une arête, au centre d’une face, au centre du cube ?`,
        steps: [r`Un sommet est partagé entre $8$ mailles, une arête entre $4$, une face entre $2$ ; le centre n’est pas partagé.`, r`Fractions : $\dfrac18$ ; $\dfrac14$ ; $\dfrac12$ ; $1$.`],
        check: { options: [r`$\dfrac18$ ; $\dfrac14$ ; $\dfrac12$ ; $1$`, r`$\dfrac14$ ; $\dfrac12$ ; $\dfrac18$ ; $1$`, r`$\dfrac18$ ; $\dfrac12$ ; $\dfrac14$ ; $1$`, r`$1$ ; $1$ ; $1$ ; $1$`], correct: 0 },
      },
      {
        ask: r`Combien d’ions Cl⁻ et d’ions Na⁺ appartiennent en propre à la maille ?`,
        steps: [r`Cl⁻ : $8\times\dfrac18+6\times\dfrac12=1+3=4$.`, r`Na⁺ : $12\times\dfrac14+1=3+1=4$.`],
        check: { options: ['4 Cl⁻ et 4 Na⁺', '14 Cl⁻ et 13 Na⁺', '1 Cl⁻ et 1 Na⁺', '8 Cl⁻ et 4 Na⁺'], correct: 0 },
      },
      {
        ask: r`Pourquoi la formule statistique est-elle NaCl ? Quelle est la coordinence de chaque ion ?`,
        steps: [r`La maille contient autant d’ions Na⁺ que d’ions Cl⁻ (rapport $1:1$) : on écrit le plus petit rapport, NaCl.`, r`Chaque ion est entouré de $6$ ions de signe opposé : coordinence $6$.`],
        check: { options: ['Rapport 1 : 1 ; coordinence 6', 'Rapport 4 : 4 ; coordinence 4', 'Rapport 1 : 1 ; coordinence 8', 'Rapport 1 : 2 ; coordinence 6'], correct: 0 },
      },
      {
        ask: r`Calcule la longueur $a$ de l’arête de la maille.`,
        steps: [r`Le long d’une arête : un Cl⁻ au sommet, un Na⁺ au milieu, un Cl⁻ à l’autre sommet, en contact. $a=2\,r(\text{Na}^+)+2\,r(\text{Cl}^-)$.`, r`$a=2\times(0{,}095+0{,}181)=0{,}552$ nm.`],
        check: { options: [r`$0{,}552$ nm`, r`$0{,}276$ nm`, r`$0{,}362$ nm`, r`$1{,}104$ nm`], correct: 0 },
      },
    ],
  },

  [`${C7}_p2`]: {
    id: `${C7}_p2_devoir`,
    statement: r`La maille cubique du chlorure de sodium contient $4$ ions Na⁺ et $4$ ions Cl⁻ ; son arête mesure $a=0{,}564$ nm $=5{,}64\times 10^{-8}$ cm. Données : $M(\text{NaCl})=58{,}5$ g/mol ; $N_A=6{,}02\times 10^{23}$ mol⁻¹.`,
    questions: [
      {
        ask: r`Calcule la masse d’une maille.`,
        steps: [r`La maille contient $4$ « motifs » NaCl : $m=\dfrac{4\times M}{N_A}=\dfrac{4\times 58{,}5}{6{,}02\times 10^{23}}$.`, r`$m\approx 3{,}89\times 10^{-22}$ g.`],
        check: { options: [r`$3{,}89\times 10^{-22}$ g`, r`$9{,}72\times 10^{-23}$ g`, r`$2{,}34\times 10^{2}$ g`, r`$1{,}41\times 10^{26}$ g`], correct: 0 },
      },
      {
        ask: r`Calcule le volume d’une maille en cm³.`,
        steps: [r`$V=a^3=\left(5{,}64\times 10^{-8}\right)^3$.`, r`$V\approx 1{,}79\times 10^{-22}$ cm³.`],
        check: { options: [r`$1{,}79\times 10^{-22}$ cm³`, r`$3{,}18\times 10^{-15}$ cm³`, r`$1{,}69\times 10^{-7}$ cm³`, r`$1{,}79\times 10^{-24}$ cm³`], correct: 0 },
      },
      {
        ask: r`Déduis-en la masse volumique du chlorure de sodium.`,
        steps: [r`$\rho=\dfrac{m}{V}=\dfrac{3{,}89\times 10^{-22}}{1{,}79\times 10^{-22}}$.`, r`$\rho\approx 2{,}17$ g/cm³.`],
        check: { options: [r`$2{,}17$ g/cm³`, r`$0{,}46$ g/cm³`, r`$21{,}7$ g/cm³`, r`$1{,}00$ g/cm³`], correct: 0 },
      },
      {
        ask: r`Le sel solide conduit-il le courant ? Et le sel fondu ou dissous dans l’eau ?`,
        steps: [r`Dans le cristal, les ions sont fixés par l’attraction électrostatique : ils ne peuvent pas se déplacer, le solide est isolant.`, r`Fondu (vers $801$ °C) ou dissous, les ions deviennent mobiles : il conduit le courant.`],
        check: { options: ['Solide : non ; fondu ou dissous : oui', 'Solide : oui ; dissous : non', 'Jamais', 'Toujours'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Physique, leçon 7 : Intensité d'un courant continu (2nde C)
  // ---------------------------------------------------------------------------
  [`${P7}_p1_quantite_electricite_mesure_ampèremetre`]: {
    id: `${P7}_p1_quantite_electricite_mesure_ampèremetre_devoir`,
    statement: r`Charge élémentaire : $e=1{,}6\times 10^{-19}$ C. 1) Un fil est traversé par $2{,}5\times 10^{20}$ électrons. 2) Un moteur est traversé par $540$ C en $3$ minutes. 3) Un ampèremètre à aiguille possède les calibres $5$ A, $1$ A et $200$ mA et une échelle de $100$ divisions ; sur le calibre $1$ A, l’aiguille s’arrête sur la division $62$. 4) Une lampe est traversée par un courant de $0{,}80$ A.`,
    questions: [
      {
        ask: r`Calcule la quantité d’électricité transportée dans le fil.`,
        steps: [r`$Q=N\times e=2{,}5\times 10^{20}\times 1{,}6\times 10^{-19}$.`, r`$Q=40$ C.`],
        check: { options: [r`$40$ C`, r`$4{,}0$ C`, r`$1{,}6\times 10^{39}$ C`, r`$400$ C`], correct: 0 },
      },
      {
        ask: r`Calcule l’intensité du courant dans le moteur.`,
        steps: [r`$\Delta t=3\times 60=180$ s.`, r`$I=\dfrac{Q}{\Delta t}=\dfrac{540}{180}=3{,}0$ A.`],
        check: { options: [r`$3{,}0$ A`, r`$180$ A`, r`$1\,620$ A`, r`$0{,}33$ A`], correct: 0 },
      },
      {
        ask: r`Quelle intensité l’ampèremètre mesure-t-il ? Le calibre $1$ A est-il le mieux adapté ?`,
        steps: [r`$I=\text{calibre}\times\dfrac{\text{lecture}}{\text{nombre de divisions}}=1\times\dfrac{62}{100}=0{,}62$ A.`, r`$0{,}62$ A dépasse $200$ mA : le plus petit calibre utilisable est bien $1$ A.`],
        check: { options: [r`$0{,}62$ A ; oui`, r`$62$ A ; oui`, r`$0{,}62$ A ; non, il faut $200$ mA`, r`$3{,}1$ A ; non, il faut $5$ A`], correct: 0 },
      },
      {
        ask: r`Combien d’électrons traversent le filament de la lampe chaque seconde ?`,
        steps: [r`En $1$ s, $Q=I\times 1=0{,}80$ C.`, r`$N=\dfrac{Q}{e}=\dfrac{0{,}80}{1{,}6\times 10^{-19}}=5{,}0\times 10^{18}$ électrons.`],
        check: { options: [r`$5{,}0\times 10^{18}$`, r`$1{,}3\times 10^{-19}$`, r`$5{,}0\times 10^{19}$`, r`$8{,}0\times 10^{18}$`], correct: 0 },
      },
    ],
  },

  [`${P7}_p2_proprietes_courant_loi_des_noeuds`]: {
    id: `${P7}_p2_proprietes_courant_loi_des_noeuds_devoir`,
    statement: r`1) Un générateur débite $I=2{,}0$ A dans trois lampes en dérivation ; on mesure $I_1=0{,}70$ A et $I_2=0{,}45$ A. 2) En un nœud N arrivent $I_a=3{,}0$ A et $I_b=5{,}0$ A ; en repartent $I_c=2{,}0$ A, $I_d=1{,}5$ A et $I_e$. 3) Une pile alimente en série un résistor, une lampe et un moteur. 4) Quatre branches identiques sont montées en dérivation et le courant principal vaut $1{,}2$ A.`,
    questions: [
      {
        ask: r`Calcule l’intensité $I_3$ dans la troisième lampe.`,
        steps: [r`Loi des nœuds : $I=I_1+I_2+I_3$.`, r`$I_3=2{,}0-0{,}70-0{,}45=0{,}85$ A.`],
        check: { options: [r`$0{,}85$ A`, r`$3{,}15$ A`, r`$1{,}15$ A`, r`$0{,}67$ A`], correct: 0 },
      },
      {
        ask: r`Calcule $I_e$.`,
        steps: [r`Somme des courants qui arrivent $=$ somme de ceux qui repartent : $3{,}0+5{,}0=2{,}0+1{,}5+I_e$.`, r`$I_e=8{,}0-3{,}5=4{,}5$ A.`],
        check: { options: [r`$4{,}5$ A`, r`$11{,}5$ A`, r`$4{,}0$ A`, r`$3{,}5$ A`], correct: 0 },
      },
      {
        ask: r`Comment varie l’intensité le long du circuit série ?`,
        steps: [r`Il n’y a pas de nœud : le courant n’a qu’un seul chemin.`, r`L’intensité est la même en tout point du circuit série.`],
        check: { options: ['Elle est la même partout', 'Elle diminue après chaque dipôle', 'Elle augmente après chaque dipôle', 'Elle est nulle après le moteur'], correct: 0 },
      },
      {
        ask: r`Quelle intensité traverse chacune des quatre branches identiques ?`,
        steps: [r`Les branches identiques se partagent également le courant principal.`, r`$\dfrac{1{,}2}{4}=0{,}30$ A par branche.`],
        check: { options: [r`$0{,}30$ A`, r`$1{,}2$ A`, r`$4{,}8$ A`, r`$0{,}60$ A`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Chimie, leçon 8 : Solutions aqueuses ioniques (2nde C)
  // ---------------------------------------------------------------------------
  [`${C8}_p1_dissolution_thermique_solubilite`]: {
    id: `${C8}_p1_dissolution_thermique_solubilite_devoir`,
    statement: r`1) En dissolvant du nitrate de potassium KNO₃ dans l’eau, la température passe de $25$ °C à $21$ °C. 2) À $20$ °C, la solubilité du chlorure de sodium vaut $s=360$ g/L ; on verse $25$ g de sel dans $50$ mL d’eau à $20$ °C.`,
    questions: [
      {
        ask: r`Comment qualifie-t-on la dissolution du nitrate de potassium ?`,
        steps: [r`La température baisse : la dissolution prend de la chaleur au milieu.`, r`Elle est endothermique.`],
        check: { options: ['Endothermique', 'Exothermique', 'Athermique', 'Explosive'], correct: 0 },
      },
      {
        ask: r`Quelle masse maximale de sel peut-on dissoudre dans les $50$ mL d’eau ?`,
        steps: [r`$m_{\max}=s\times V=360\times 0{,}050$.`, r`$m_{\max}=18$ g.`],
        check: { options: [r`$18$ g`, r`$7{,}2$ g`, r`$180$ g`, r`$25$ g`], correct: 0 },
      },
      {
        ask: r`Quelle masse de sel reste au fond du bécher ? La solution est-elle saturée ?`,
        steps: [r`$25-18=7$ g de sel ne se dissolvent pas.`, r`La solution contient la masse maximale dissoute : elle est saturée.`],
        check: { options: [r`$7$ g ; oui, saturée`, r`$0$ g ; non`, r`$7$ g ; non`, r`$18$ g ; oui, saturée`], correct: 0 },
      },
      {
        ask: r`Pourquoi la solution de sel conduit-elle le courant, alors que l’eau pure le conduit très peu ?`,
        steps: [r`Lors de la dissolution, le cristal se dissocie et les ions Na⁺ et Cl⁻ sont hydratés, puis dispersés dans l’eau.`, r`Ces ions mobiles transportent le courant ; l’eau pure en contient très peu.`],
        check: { options: ['Elle contient des ions mobiles', 'Elle contient des électrons libres', 'Le sel est un métal', 'L’eau salée est plus chaude'], correct: 0 },
      },
    ],
  },

  [`${C8}_p2_concentrations_electroneutralite_electrolyse`]: {
    id: `${C8}_p2_concentrations_electroneutralite_electrolyse_devoir`,
    statement: r`1) On dissout $11{,}7$ g de chlorure de sodium ($M=58{,}5$ g/mol) dans de l’eau pour obtenir $500$ mL de solution. 2) Une solution de chlorure de calcium CaCl₂ a une concentration $C=0{,}15$ mol/L. 3) On électrolyse une solution de chlorure de sodium avec des électrodes de graphite.`,
    questions: [
      {
        ask: r`Calcule la concentration molaire de la solution de chlorure de sodium.`,
        steps: [r`$n=\dfrac{11{,}7}{58{,}5}=0{,}20$ mol.`, r`$C=\dfrac{n}{V}=\dfrac{0{,}20}{0{,}500}=0{,}40$ mol/L.`],
        check: { options: [r`$0{,}40$ mol/L`, r`$0{,}20$ mol/L`, r`$0{,}10$ mol/L`, r`$23{,}4$ mol/L`], correct: 0 },
      },
      {
        ask: r`Calcule sa concentration massique.`,
        steps: [r`$C_m=C\times M=0{,}40\times 58{,}5$ (ou $\dfrac{11{,}7}{0{,}500}$).`, r`$C_m=23{,}4$ g/L.`],
        check: { options: [r`$23{,}4$ g/L`, r`$5{,}85$ g/L`, r`$11{,}7$ g/L`, r`$146$ g/L`], correct: 0 },
      },
      {
        ask: r`Donne les concentrations des ions dans la solution de chlorure de calcium et vérifie l’électroneutralité.`,
        steps: [r`CaCl₂ → Ca²⁺ + 2 Cl⁻ : $[\text{Ca}^{2+}]=0{,}15$ mol/L et $[\text{Cl}^-]=0{,}30$ mol/L.`, r`Électroneutralité : $2\,[\text{Ca}^{2+}]=[\text{Cl}^-]$, soit $0{,}30=0{,}30$.`],
        check: { options: [r`$0{,}15$ et $0{,}30$ mol/L ; $2[\text{Ca}^{2+}]=[\text{Cl}^-]$`, r`$0{,}15$ et $0{,}15$ mol/L ; $[\text{Ca}^{2+}]=[\text{Cl}^-]$`, r`$0{,}30$ et $0{,}15$ mol/L ; $[\text{Ca}^{2+}]=2[\text{Cl}^-]$`, r`$0{,}075$ et $0{,}15$ mol/L ; $2[\text{Ca}^{2+}]=[\text{Cl}^-]$`], correct: 0 },
      },
      {
        ask: r`Qu’observe-t-on à chaque électrode lors de l’électrolyse ?`,
        steps: [r`À l’anode ($+$) : dégagement de dichlore Cl₂, qui décolore l’indigo.`, r`À la cathode ($-$) : dégagement de dihydrogène H₂ et formation d’ions OH⁻ (la phénolphtaléine rosit).`],
        check: { options: ['Anode : Cl₂ ; cathode : H₂ et OH⁻', 'Anode : H₂ ; cathode : Cl₂', 'Anode : O₂ ; cathode : dépôt de sodium', 'Aucun dégagement gazeux'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Physique, leçon 8 : Tension électrique (2nde C)
  // ---------------------------------------------------------------------------
  [`${P8}_p1_notion_tension_lois_tensions_continues`]: {
    id: `${P8}_p1_notion_tension_lois_tensions_continues_devoir`,
    statement: r`1) Dans un circuit, le potentiel du point A vaut $V_A=7{,}5$ V et celui du point B vaut $V_B=1{,}5$ V. 2) Quatre lampes identiques sont montées en série aux bornes d’un générateur de $9{,}0$ V. 3) Dans une portion de circuit, $U_{AB}=4{,}0$ V et $U_{BC}=2{,}5$ V. 4) Un interrupteur est monté en série avec une lampe aux bornes d’une pile de $6{,}0$ V.`,
    questions: [
      {
        ask: r`Calcule $U_{AB}$ puis $U_{BA}$.`,
        steps: [r`$U_{AB}=V_A-V_B=7{,}5-1{,}5=6{,}0$ V.`, r`$U_{BA}=-U_{AB}=-6{,}0$ V.`],
        check: { options: [r`$6{,}0$ V et $-6{,}0$ V`, r`$9{,}0$ V et $-9{,}0$ V`, r`$-6{,}0$ V et $6{,}0$ V`, r`$6{,}0$ V et $6{,}0$ V`], correct: 0 },
      },
      {
        ask: r`Quelle est la tension aux bornes de chaque lampe ?`,
        steps: [r`En série, les tensions s’additionnent : $4\,U=9{,}0$ V.`, r`$U=2{,}25$ V par lampe.`],
        check: { options: [r`$2{,}25$ V`, r`$9{,}0$ V`, r`$36$ V`, r`$4{,}5$ V`], correct: 0 },
      },
      {
        ask: r`Calcule $U_{AC}$ puis $U_{CA}$.`,
        steps: [r`Additivité des tensions : $U_{AC}=U_{AB}+U_{BC}=4{,}0+2{,}5=6{,}5$ V.`, r`$U_{CA}=-6{,}5$ V.`],
        check: { options: [r`$6{,}5$ V et $-6{,}5$ V`, r`$1{,}5$ V et $-1{,}5$ V`, r`$-6{,}5$ V et $6{,}5$ V`, r`$6{,}5$ V et $6{,}5$ V`], correct: 0 },
      },
      {
        ask: r`Quelle tension mesure-t-on aux bornes de l’interrupteur ouvert, puis fermé ?`,
        steps: [r`Ouvert : aucun courant, la lampe a une tension nulle et toute la tension de la pile se retrouve aux bornes de l’interrupteur, $6{,}0$ V.`, r`Fermé : l’interrupteur se comporte comme un fil, sa tension est nulle.`],
        check: { options: [r`$6{,}0$ V puis $0$ V`, r`$0$ V puis $6{,}0$ V`, r`$0$ V dans les deux cas`, r`$3{,}0$ V dans les deux cas`], correct: 0 },
      },
    ],
  },

  [`${P8}_p2_visualisation_oscilloscope_sinusoidale`]: {
    id: `${P8}_p2_visualisation_oscilloscope_sinusoidale_devoir`,
    statement: r`1) Une tension continue est observée avec la sensibilité verticale $5$ V/div : le spot est dévié de $2{,}4$ divisions vers le bas. 2) Une tension sinusoïdale est observée avec la sensibilité $2$ V/div et la base de temps $2$ ms/div : une période occupe $5$ divisions et le sommet de la courbe est à $3$ divisions au-dessus de l’axe central. 3) Un signal a une fréquence de $250$ Hz.`,
    questions: [
      {
        ask: r`Quelle est la valeur de la tension continue ?`,
        steps: [r`$U=\text{déviation}\times\text{sensibilité}$, avec un signe moins car le spot descend.`, r`$U=-2{,}4\times 5=-12$ V.`],
        check: { options: [r`$-12$ V`, r`$12$ V`, r`$-2{,}1$ V`, r`$-7{,}4$ V`], correct: 0 },
      },
      {
        ask: r`Calcule la période et la fréquence de la tension sinusoïdale.`,
        steps: [r`$T=5\times 2=10$ ms $=0{,}010$ s.`, r`$N=\dfrac1T=\dfrac{1}{0{,}010}=100$ Hz.`],
        check: { options: [r`$10$ ms et $100$ Hz`, r`$2{,}5$ ms et $400$ Hz`, r`$10$ ms et $10$ Hz`, r`$7$ ms et $143$ Hz`], correct: 0 },
      },
      {
        ask: r`Calcule sa tension maximale et sa tension efficace.`,
        steps: [r`$U_{\max}=3\times 2=6{,}0$ V.`, r`$U_{\text{eff}}=\dfrac{U_{\max}}{\sqrt2}=\dfrac{6{,}0}{1{,}414}\approx 4{,}24$ V.`],
        check: { options: [r`$6{,}0$ V et $4{,}24$ V`, r`$6{,}0$ V et $8{,}5$ V`, r`$12$ V et $8{,}5$ V`, r`$3{,}0$ V et $2{,}1$ V`], correct: 0 },
      },
      {
        ask: r`Calcule la période du signal de $250$ Hz. Sur combien de divisions s’étale une période avec la base de temps $1$ ms/div ?`,
        steps: [r`$T=\dfrac1N=\dfrac{1}{250}=0{,}004$ s $=4$ ms.`, r`Nombre de divisions : $\dfrac{4}{1}=4$ divisions.`],
        check: { options: [r`$4$ ms ; $4$ divisions`, r`$0{,}4$ ms ; $0{,}4$ division`, r`$4$ ms ; $250$ divisions`, r`$25$ ms ; $25$ divisions`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Chimie, leçon 9 : Tests d'identification de quelques ions (2nde C)
  // ---------------------------------------------------------------------------
  [`${C9}_p1_couleurs_flamme_cations`]: {
    id: `${C9}_p1_couleurs_flamme_cations_devoir`,
    statement: r`On dispose de trois solutions incolores ou colorées, notées S₁, S₂ et S₃. On y ajoute quelques gouttes de soude (Na⁺ + OH⁻). S₁ donne un précipité rouille ; S₂ donne un précipité vert ; S₃ donne un précipité blanc gélatineux. Par ailleurs, un sel inconnu colore la flamme du bec Bunsen en jaune-orangé.`,
    questions: [
      {
        ask: r`Quel cation contient S₁ ? Écris l’équation de la précipitation.`,
        steps: [r`Le précipité rouille est l’hydroxyde de fer(III) : S₁ contient Fe³⁺.`, r`Fe³⁺ + 3 OH⁻ → Fe(OH)₃.`],
        check: { options: ['Fe³⁺ ; Fe³⁺ + 3 OH⁻ → Fe(OH)₃', 'Fe²⁺ ; Fe²⁺ + 2 OH⁻ → Fe(OH)₂', 'Cu²⁺ ; Cu²⁺ + 2 OH⁻ → Cu(OH)₂', 'Fe³⁺ ; Fe³⁺ + OH⁻ → FeOH'], correct: 0 },
      },
      {
        ask: r`Quel cation contient S₂ ? Écris l’équation.`,
        steps: [r`Le précipité vert est l’hydroxyde de fer(II) : S₂ contient Fe²⁺.`, r`Fe²⁺ + 2 OH⁻ → Fe(OH)₂.`],
        check: { options: ['Fe²⁺ ; Fe²⁺ + 2 OH⁻ → Fe(OH)₂', 'Fe³⁺ ; Fe³⁺ + 3 OH⁻ → Fe(OH)₃', 'Zn²⁺ ; Zn²⁺ + 2 OH⁻ → Zn(OH)₂', 'Cu²⁺ ; Cu²⁺ + 2 OH⁻ → Cu(OH)₂'], correct: 0 },
      },
      {
        ask: r`S₃ contient des ions aluminium. Écris l’équation de la précipitation.`,
        steps: [r`L’ion Al³⁺ porte $3$ charges positives : il lui faut $3$ ions OH⁻.`, r`Al³⁺ + 3 OH⁻ → Al(OH)₃ (précipité blanc).`],
        check: { options: ['Al³⁺ + 3 OH⁻ → Al(OH)₃', 'Al³⁺ + OH⁻ → AlOH', 'Al²⁺ + 2 OH⁻ → Al(OH)₂', 'Al + 3 OH⁻ → Al(OH)₃'], correct: 0 },
      },
      {
        ask: r`Quel ion révèle la flamme jaune-orangé ?`,
        steps: [r`Le test de flamme caractérise certains cations par leur couleur.`, r`La couleur jaune-orangé est celle des ions sodium Na⁺.`],
        check: { options: ['Na⁺', 'Cu²⁺', 'K⁺', 'Fe³⁺'], correct: 0 },
      },
    ],
  },

  [`${C9}_p2_anions_degagement_gazeux`]: {
    id: `${C9}_p2_anions_degagement_gazeux_devoir`,
    statement: r`Réactifs disponibles : nitrate d’argent (Ag⁺ + NO₃⁻), chlorure de baryum (Ba²⁺ + 2 Cl⁻), soude, acide chlorhydrique et eau de chaux. Une solution A donne un précipité bleu avec la soude et un précipité blanc avec le chlorure de baryum. Une solution B donne un précipité rouille avec la soude et un précipité blanc qui noircit à la lumière avec le nitrate d’argent.`,
    questions: [
      {
        ask: r`Quel réactif permet de mettre en évidence les ions chlorure ? Écris l’équation.`,
        steps: [r`Les ions Cl⁻ donnent avec Ag⁺ un précipité blanc de chlorure d’argent, qui noircit à la lumière.`, r`Ag⁺ + Cl⁻ → AgCl.`],
        check: { options: ['Nitrate d’argent ; Ag⁺ + Cl⁻ → AgCl', 'Chlorure de baryum ; Ba²⁺ + Cl⁻ → BaCl', 'Soude ; OH⁻ + Cl⁻ → ClOH', 'Eau de chaux ; Ca²⁺ + 2 Cl⁻ → CaCl₂'], correct: 0 },
      },
      {
        ask: r`Quelle est la solution A ?`,
        steps: [r`Précipité bleu avec la soude : ions Cu²⁺. Précipité blanc avec Ba²⁺ : ions SO₄²⁻ (BaSO₄).`, r`A est une solution de sulfate de cuivre(II) CuSO₄.`],
        check: { options: ['Sulfate de cuivre(II)', 'Chlorure de cuivre(II)', 'Sulfate de fer(III)', 'Nitrate de cuivre(II)'], correct: 0 },
      },
      {
        ask: r`Quelle est la solution B ?`,
        steps: [r`Précipité rouille avec la soude : ions Fe³⁺. Précipité blanc noircissant avec Ag⁺ : ions Cl⁻.`, r`B est une solution de chlorure de fer(III) FeCl₃.`],
        check: { options: ['Chlorure de fer(III)', 'Chlorure de fer(II)', 'Sulfate de fer(III)', 'Chlorure de sodium'], correct: 0 },
      },
      {
        ask: r`Comment montrer qu’une poudre blanche est un carbonate ?`,
        steps: [r`On y verse de l’acide chlorhydrique : une effervescence se produit (dégagement de dioxyde de carbone).`, r`On fait barboter le gaz dans l’eau de chaux : elle se trouble.`],
        check: { options: ['Acide chlorhydrique : effervescence ; le gaz trouble l’eau de chaux', 'Soude : précipité bleu', 'Nitrate d’argent : précipité blanc', 'Flamme : couleur verte'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Physique, leçon 9 : Quelques dipôles passifs (2nde C)
  // ---------------------------------------------------------------------------
  [`${P9}_p1_conducteur_ohmique_loi_ohm_associations`]: {
    id: `${P9}_p1_conducteur_ohmique_loi_ohm_associations_devoir`,
    statement: r`Code des couleurs : noir $0$, marron $1$, rouge $2$, orange $3$, jaune $4$, vert $5$, bleu $6$, violet $7$, gris $8$, blanc $9$ (les deux premiers anneaux donnent les chiffres, le troisième la puissance de $10$). 1) Un conducteur ohmique de $220$ Ω est traversé par $25$ mA. 2) On associe $R_1=47$ Ω et $R_2=33$ Ω en série, puis $R_3=60$ Ω et $R_4=40$ Ω en dérivation. 3) Une résistance porte les anneaux jaune, violet, rouge.`,
    questions: [
      {
        ask: r`Calcule la tension aux bornes du conducteur de $220$ Ω.`,
        steps: [r`Loi d’Ohm : $U=R\,I$ avec $I=0{,}025$ A.`, r`$U=220\times 0{,}025=5{,}5$ V.`],
        check: { options: [r`$5{,}5$ V`, r`$5\,500$ V`, r`$8{,}8$ V`, r`$0{,}11$ V`], correct: 0 },
      },
      {
        ask: r`Calcule la résistance équivalente de $R_1$ et $R_2$ en série.`,
        steps: [r`En série, les résistances s’additionnent.`, r`$R=47+33=80$ Ω.`],
        check: { options: [r`$80$ Ω`, r`$19$ Ω`, r`$14$ Ω`, r`$1\,551$ Ω`], correct: 0 },
      },
      {
        ask: r`Calcule la résistance équivalente de $R_3$ et $R_4$ en dérivation.`,
        steps: [r`$\dfrac1R=\dfrac{1}{60}+\dfrac{1}{40}=\dfrac{2+3}{120}=\dfrac{5}{120}$.`, r`$R=\dfrac{120}{5}=24$ Ω (plus petite que chacune des deux).`],
        check: { options: [r`$24$ Ω`, r`$100$ Ω`, r`$50$ Ω`, r`$20$ Ω`], correct: 0 },
      },
      {
        ask: r`Quelle est la valeur de la résistance jaune, violet, rouge ?`,
        steps: [r`Jaune $=4$, violet $=7$ : on lit $47$. Rouge $=2$ : on multiplie par $10^2$.`, r`$R=47\times 100=4\,700$ Ω $=4{,}7$ kΩ.`],
        check: { options: [r`$4{,}7$ kΩ`, r`$472$ Ω`, r`$47$ Ω`, r`$47$ kΩ`], correct: 0 },
      },
    ],
  },

  [`${P9}_p2_dipoles_non_lineaires_diodes_lampe`]: {
    id: `${P9}_p2_dipoles_non_lineaires_diodes_lampe_devoir`,
    statement: r`1) Une diode au silicium a une tension de seuil $U_s=0{,}6$ V. 2) Une diode Zener a une tension de seuil directe de $0{,}7$ V et une tension Zener $U_Z=5{,}1$ V. 3) Pour une lampe à incandescence, on mesure $I=0{,}20$ A sous $U=2{,}0$ V, puis $I=0{,}40$ A sous $U=6{,}0$ V.`,
    questions: [
      {
        ask: r`La diode au silicium est polarisée en sens direct sous $0{,}4$ V. Est-elle passante ?`,
        steps: [r`En sens direct, la diode ne laisse passer le courant que si $U>U_s$.`, r`$0{,}4<0{,}6$ V : elle est bloquée, $I=0$.`],
        check: { options: [r`Non : $0{,}4<0{,}6$ V, $I=0$`, r`Oui : elle est en sens direct`, r`Oui, avec $I=0{,}4$ A`, r`Non : elle est en sens inverse`], correct: 0 },
      },
      {
        ask: r`La même diode est montée en sens inverse sous $5$ V. Que vaut le courant ?`,
        steps: [r`En sens inverse (sous la tension de claquage), une diode ordinaire bloque le courant.`, r`$I\approx 0$.`],
        check: { options: [r`$I\approx 0$`, r`$I=5$ A`, r`$I=0{,}6$ A`, r`$I$ très grand`], correct: 0 },
      },
      {
        ask: r`Quelle tension apparaît aux bornes de la diode Zener lorsqu’elle conduit en sens inverse ?`,
        steps: [r`En inverse, au-delà de la tension Zener, la diode conduit en gardant une tension presque constante.`, r`$U=U_Z=5{,}1$ V : elle sert à stabiliser une tension.`],
        check: { options: [r`$5{,}1$ V`, r`$0{,}7$ V`, r`$5{,}8$ V`, r`$0$ V`], correct: 0 },
      },
      {
        ask: r`Calcule la résistance de la lampe dans les deux cas. Pourquoi sa caractéristique n’est-elle pas une droite ?`,
        steps: [r`$R_1=\dfrac{2{,}0}{0{,}20}=10$ Ω et $R_2=\dfrac{6{,}0}{0{,}40}=15$ Ω.`, r`La résistance du filament augmente quand il chauffe : $U$ n’est pas proportionnelle à $I$.`],
        check: { options: [r`$10$ Ω puis $15$ Ω ; le filament chauffe`, r`$10$ Ω dans les deux cas ; dipôle linéaire`, r`$0{,}1$ Ω puis $0{,}07$ Ω ; le filament refroidit`, r`$15$ Ω puis $10$ Ω ; le filament chauffe`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Chimie, leçon 10 : Solutions acides et basiques. Mesure de pH (2nde C)
  // ---------------------------------------------------------------------------
  [`${C10}_p1_acide_chlorhydrique_soude_reactions`]: {
    id: `${C10}_p1_acide_chlorhydrique_soude_reactions_devoir`,
    statement: r`On dispose d’une solution d’acide chlorhydrique, d’une solution d’hydroxyde de sodium (soude), de bleu de bromothymol (BBT), de phénolphtaléine, de grenaille de zinc et de copeaux de cuivre.`,
    questions: [
      {
        ask: r`Quelles couleurs prend le BBT dans l’acide chlorhydrique et dans la soude ? Et la phénolphtaléine dans la soude ?`,
        steps: [r`BBT : jaune en milieu acide, bleu en milieu basique.`, r`Phénolphtaléine : rose en milieu basique.`],
        check: { options: ['Jaune ; bleu ; rose', 'Bleu ; jaune ; incolore', 'Vert ; vert ; rose', 'Jaune ; bleu ; incolore'], correct: 0 },
      },
      {
        ask: r`On verse de l’acide chlorhydrique sur du zinc. Quel gaz se dégage ? Écris l’équation.`,
        steps: [r`Le zinc est attaqué par les ions hydronium ; il se dégage du dihydrogène (petite détonation à la flamme).`, r`Zn + 2 H₃O⁺ → Zn²⁺ + H₂ + 2 H₂O.`],
        check: { options: ['H₂ ; Zn + 2 H₃O⁺ → Zn²⁺ + H₂ + 2 H₂O', 'O₂ ; Zn + H₃O⁺ → Zn⁺ + O₂', 'Cl₂ ; Zn + 2 Cl⁻ → ZnCl₂', 'CO₂ ; Zn + 2 H₃O⁺ → Zn²⁺ + CO₂'], correct: 0 },
      },
      {
        ask: r`Que se passe-t-il avec le cuivre ?`,
        steps: [r`Le cuivre n’est pas attaqué par l’acide chlorhydrique dilué.`, r`Aucune réaction, aucun dégagement gazeux.`],
        check: { options: ['Rien : il n’est pas attaqué', 'Il se dégage du dihydrogène', 'La solution devient bleue', 'Il se forme un dépôt rouge'], correct: 0 },
      },
      {
        ask: r`Écris l’équation de la dissolution du chlorure d’hydrogène gazeux HCl dans l’eau.`,
        steps: [r`HCl cède un proton H⁺ à une molécule d’eau.`, r`HCl + H₂O → H₃O⁺ + Cl⁻ : c’est l’acide chlorhydrique.`],
        check: { options: ['HCl + H₂O → H₃O⁺ + Cl⁻', 'HCl + H₂O → H₂ + HClO', 'HCl → H + Cl', 'HCl + H₂O → OH⁻ + H₂Cl⁺'], correct: 0 },
      },
    ],
  },

  [`${C10}_p2_definition_ph_echelle_dilution`]: {
    id: `${C10}_p2_definition_ph_echelle_dilution_devoir`,
    statement: r`À $25$ °C : $\text{pH}=-\log[\text{H}_3\text{O}^+]$ et $[\text{H}_3\text{O}^+]\times[\text{OH}^-]=10^{-14}$. Une solution S₁ a $[\text{H}_3\text{O}^+]=10^{-5}$ mol/L. Une solution de soude S₂ a $[\text{OH}^-]=10^{-3}$ mol/L. Une solution d’acide chlorhydrique S₃ a un pH égal à $3$.`,
    questions: [
      {
        ask: r`Quel est le pH de S₁ ? Quelle est sa nature ?`,
        steps: [r`$\text{pH}=-\log 10^{-5}=5$.`, r`$5<7$ : S₁ est acide.`],
        check: { options: ['pH = 5 ; acide', 'pH = 5 ; basique', 'pH = 9 ; basique', 'pH = −5 ; acide'], correct: 0 },
      },
      {
        ask: r`Calcule $[\text{OH}^-]$ dans S₁.`,
        steps: [r`$[\text{OH}^-]=\dfrac{10^{-14}}{10^{-5}}$.`, r`$[\text{OH}^-]=10^{-9}$ mol/L.`],
        check: { options: [r`$10^{-9}$ mol/L`, r`$10^{-5}$ mol/L`, r`$10^{9}$ mol/L`, r`$10^{-19}$ mol/L`], correct: 0 },
      },
      {
        ask: r`Calcule $[\text{H}_3\text{O}^+]$ et le pH de S₂.`,
        steps: [r`$[\text{H}_3\text{O}^+]=\dfrac{10^{-14}}{10^{-3}}=10^{-11}$ mol/L.`, r`$\text{pH}=11$ : la solution est basique.`],
        check: { options: [r`$10^{-11}$ mol/L ; pH $=11$`, r`$10^{-3}$ mol/L ; pH $=3$`, r`$10^{-11}$ mol/L ; pH $=3$`, r`$10^{-17}$ mol/L ; pH $=17$`], correct: 0 },
      },
      {
        ask: r`On dilue S₃ $100$ fois. Quel est le nouveau pH ?`,
        steps: [r`$[\text{H}_3\text{O}^+]$ passe de $10^{-3}$ à $10^{-3}\div 100=10^{-5}$ mol/L.`, r`Le pH passe de $3$ à $5$ : il se rapproche de $7$ sans le dépasser.`],
        check: { options: ['5', '1', '300', '7'], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Physique, leçon 10 : Dipôle actif, point de fonctionnement (2nde C)
  // ---------------------------------------------------------------------------
  [`${P10}_p1_caracteristique_pile_fem_resistance_interne`]: {
    id: `${P10}_p1_caracteristique_pile_fem_resistance_interne_devoir`,
    statement: r`1) Une pile a une f.é.m. $E=6{,}0$ V et une résistance interne $r=1{,}5$ Ω ; elle débite $I=0{,}40$ A. 2) La caractéristique d’un générateur a pour équation $U_{PN}=9-0{,}5\,I$ (unités SI). 3) Une batterie a une tension à vide de $12{,}6$ V ; quand elle débite $8{,}0$ A, sa tension vaut $12{,}0$ V.`,
    questions: [
      {
        ask: r`Calcule la tension aux bornes de la pile.`,
        steps: [r`$U_{PN}=E-r\,I=6{,}0-1{,}5\times 0{,}40$.`, r`$U_{PN}=6{,}0-0{,}60=5{,}4$ V.`],
        check: { options: [r`$5{,}4$ V`, r`$6{,}6$ V`, r`$6{,}0$ V`, r`$3{,}6$ V`], correct: 0 },
      },
      {
        ask: r`Calcule l’intensité de court-circuit de cette pile.`,
        steps: [r`En court-circuit, $U_{PN}=0$, donc $E=r\,I_{cc}$.`, r`$I_{cc}=\dfrac{E}{r}=\dfrac{6{,}0}{1{,}5}=4{,}0$ A.`],
        check: { options: [r`$4{,}0$ A`, r`$9{,}0$ A`, r`$0{,}25$ A`, r`$15$ A`], correct: 0 },
      },
      {
        ask: r`Donne la f.é.m. et la résistance interne du générateur de la question 2.`,
        steps: [r`Par identification avec $U_{PN}=E-r\,I$ :`, r`$E=9$ V et $r=0{,}5$ Ω.`],
        check: { options: [r`$E=9$ V ; $r=0{,}5$ Ω`, r`$E=0{,}5$ V ; $r=9$ Ω`, r`$E=9$ V ; $r=-0{,}5$ Ω`, r`$E=4{,}5$ V ; $r=0{,}5$ Ω`], correct: 0 },
      },
      {
        ask: r`Calcule la résistance interne de la batterie.`,
        steps: [r`La tension à vide est la f.é.m. : $E=12{,}6$ V.`, r`$r=\dfrac{E-U}{I}=\dfrac{12{,}6-12{,}0}{8{,}0}=0{,}075$ Ω.`],
        check: { options: [r`$0{,}075$ Ω`, r`$1{,}5$ Ω`, r`$0{,}6$ Ω`, r`$13{,}3$ Ω`], correct: 0 },
      },
    ],
  },

  [`${P10}_p2_point_fonctionnement_loi_de_pouillet`]: {
    id: `${P10}_p2_point_fonctionnement_loi_de_pouillet_devoir`,
    statement: r`1) Une pile ($E=6{,}0$ V, $r=2{,}0$ Ω) alimente un résistor $R=10$ Ω. 2) Deux piles identiques ($E=4{,}5$ V, $r=1{,}0$ Ω chacune), montées en série dans le même sens, alimentent un résistor de $7{,}0$ Ω.`,
    questions: [
      {
        ask: r`Calcule l’intensité du courant dans le circuit 1.`,
        steps: [r`Loi de Pouillet : $I=\dfrac{E}{R+r}=\dfrac{6{,}0}{10+2{,}0}$.`, r`$I=0{,}50$ A.`],
        check: { options: [r`$0{,}50$ A`, r`$0{,}60$ A`, r`$3{,}0$ A`, r`$0{,}75$ A`], correct: 0 },
      },
      {
        ask: r`Quelles sont les coordonnées du point de fonctionnement du circuit 1 ?`,
        steps: [r`$U_F=E-r\,I_F=6{,}0-2{,}0\times 0{,}50=5{,}0$ V (on vérifie : $R\,I_F=10\times 0{,}50=5{,}0$ V).`, r`Point de fonctionnement : $(I_F\,;U_F)=(0{,}50$ A $;5{,}0$ V$)$.`],
        check: { options: [r`$(0{,}50$ A $;5{,}0$ V$)$`, r`$(0{,}50$ A $;6{,}0$ V$)$`, r`$(0{,}60$ A $;6{,}0$ V$)$`, r`$(3{,}0$ A $;0$ V$)$`], correct: 0 },
      },
      {
        ask: r`Calcule l’intensité dans le circuit 2.`,
        steps: [r`En série concordante, les f.é.m. et les résistances internes s’additionnent : $9{,}0$ V et $2{,}0$ Ω.`, r`$I=\dfrac{9{,}0}{7{,}0+2{,}0}=1{,}0$ A.`],
        check: { options: [r`$1{,}0$ A`, r`$0{,}50$ A`, r`$0{,}56$ A`, r`$1{,}3$ A`], correct: 0 },
      },
      {
        ask: r`Dans le circuit 1, on remplace $R$ par une résistance plus grande. Comment évoluent $I_F$ et $U_F$ ?`,
        steps: [r`$I=\dfrac{E}{R+r}$ diminue quand $R$ augmente.`, r`$U_F=E-r\,I_F$ augmente et se rapproche de $E$.`],
        check: { options: [r`$I_F$ diminue, $U_F$ augmente`, r`$I_F$ augmente, $U_F$ diminue`, r`Les deux augmentent`, r`Rien ne change`], correct: 0 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Chimie, leçon 11 : Réaction acido-basique. Dosage (2nde C)
  // ---------------------------------------------------------------------------
  [`${C11}_p1_caracteristiques_reaction_bilan`]: {
    id: `${C11}_p1_caracteristiques_reaction_bilan_devoir`,
    statement: r`On mélange $V_A=15$ mL d’acide chlorhydrique de concentration $C_A=0{,}20$ mol/L et $V_B=20$ mL de soude de concentration $C_B=0{,}10$ mol/L, en présence de quelques gouttes de BBT.`,
    questions: [
      {
        ask: r`Quelles sont les caractéristiques de cette réaction ? Écris son équation-bilan.`,
        steps: [r`La réaction est rapide, totale et exothermique (la température s’élève).`, r`H₃O⁺ + OH⁻ → 2 H₂O (Na⁺ et Cl⁻ sont spectateurs).`],
        check: { options: ['Rapide, totale, exothermique ; H₃O⁺ + OH⁻ → 2 H₂O', 'Lente, limitée, endothermique ; H₃O⁺ + OH⁻ → 2 H₂O', 'Rapide, totale, exothermique ; Na⁺ + Cl⁻ → NaCl', 'Rapide, limitée, athermique ; H⁺ + OH⁻ → H₂O₂'], correct: 0 },
      },
      {
        ask: r`Calcule les quantités initiales d’ions H₃O⁺ et OH⁻.`,
        steps: [r`$n(\text{H}_3\text{O}^+)=C_A\,V_A=0{,}20\times 0{,}015=3{,}0\times 10^{-3}$ mol.`, r`$n(\text{OH}^-)=C_B\,V_B=0{,}10\times 0{,}020=2{,}0\times 10^{-3}$ mol.`],
        check: { options: [r`$3{,}0\times 10^{-3}$ et $2{,}0\times 10^{-3}$ mol`, r`$3{,}0$ et $2{,}0$ mol`, r`$2{,}0\times 10^{-3}$ et $3{,}0\times 10^{-3}$ mol`, r`$1{,}3\times 10^{-2}$ et $2{,}0\times 10^{-3}$ mol`], correct: 0 },
      },
      {
        ask: r`Quel ion est en excès, de combien ? Quelle est la couleur du BBT ?`,
        steps: [r`Les ions réagissent mole à mole : il reste $3{,}0\times 10^{-3}-2{,}0\times 10^{-3}=1{,}0\times 10^{-3}$ mol de H₃O⁺.`, r`Le mélange final est acide : le BBT est jaune.`],
        check: { options: [r`H₃O⁺, $1{,}0\times 10^{-3}$ mol ; jaune`, r`OH⁻, $1{,}0\times 10^{-3}$ mol ; bleu`, r`Aucun ; vert`, r`H₃O⁺, $5{,}0\times 10^{-3}$ mol ; jaune`], correct: 0 },
      },
      {
        ask: r`On refait le mélange en proportions exactes, puis on évapore l’eau. Que recueille-t-on ?`,
        steps: [r`À la neutralisation exacte, il ne reste en solution que les ions Na⁺ et Cl⁻.`, r`Après évaporation, on recueille des cristaux de chlorure de sodium NaCl.`],
        check: { options: ['Du chlorure de sodium', 'De la soude', 'Rien', 'Du chlorure d’hydrogène'], correct: 0 },
      },
    ],
  },

  [`${C11}_p2_dosage_principe_equivalence_calculs`]: {
    id: `${C11}_p2_dosage_principe_equivalence_calculs_devoir`,
    statement: r`On dose $V_A=25$ mL d’une solution d’acide chlorhydrique de concentration inconnue $C_A$ par une solution de soude de concentration $C_B=0{,}080$ mol/L, en présence de BBT. Le virage se produit pour $V_{BE}=12{,}5$ mL. Dans un second dosage, on veut doser $20$ mL d’acide de concentration $0{,}050$ mol/L par une soude à $0{,}10$ mol/L.`,
    questions: [
      {
        ask: r`Définis l’équivalence de ce dosage.`,
        steps: [r`À l’équivalence, les réactifs ont été mélangés dans les proportions de l’équation.`, r`$n(\text{OH}^-)_{\text{versé}}=n(\text{H}_3\text{O}^+)_{\text{initial}}$, soit $C_A\,V_A=C_B\,V_{BE}$.`],
        check: { options: [r`$n(\text{OH}^-)$ versé $=n(\text{H}_3\text{O}^+)$ initial`, r`Le volume de soude égale le volume d’acide`, r`Le pH vaut $0$`, r`Toute la soude de la burette est versée`], correct: 0 },
      },
      {
        ask: r`Quel changement de couleur signale l’équivalence ? Où place-t-on la soude ?`,
        steps: [r`La solution titrante (soude, de concentration connue) est dans la burette.`, r`Le BBT passe du jaune (acide) au vert à l’équivalence.`],
        check: { options: ['Jaune → vert ; soude dans la burette', 'Bleu → jaune ; soude dans le bécher', 'Incolore → rose ; soude dans le bécher', 'Vert → bleu ; acide dans la burette'], correct: 0 },
      },
      {
        ask: r`Calcule la concentration $C_A$ de l’acide.`,
        steps: [r`$C_A=\dfrac{C_B\,V_{BE}}{V_A}=\dfrac{0{,}080\times 12{,}5}{25}$.`, r`$C_A=0{,}040$ mol/L.`],
        check: { options: [r`$0{,}040$ mol/L`, r`$0{,}16$ mol/L`, r`$0{,}080$ mol/L`, r`$0{,}40$ mol/L`], correct: 0 },
      },
      {
        ask: r`Quel volume de soude faudra-t-il verser dans le second dosage pour atteindre l’équivalence ?`,
        steps: [r`$V_{BE}=\dfrac{C_A\,V_A}{C_B}=\dfrac{0{,}050\times 20}{0{,}10}$.`, r`$V_{BE}=10$ mL.`],
        check: { options: [r`$10$ mL`, r`$40$ mL`, r`$20$ mL`, r`$1{,}0$ mL`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 2nde A — Chimie, leçon 1 : L'élément chimique
  // ===========================================================================
  [`${AC1}_p1`]: {
    id: `${AC1}_p1_devoir`,
    statement: r`Un élève réalise trois expériences. 1) Il chauffe dans l’air $2{,}54$ g de fil de cuivre : le cuivre se combine avec $0{,}64$ g de dioxygène. 2) Il chauffe le solide obtenu avec de la poudre de carbone et fait passer le gaz formé dans de l’eau de chaux. 3) Il plonge un clou en fer dans une solution bleue de sulfate de cuivre.`,
    questions: [
      {
        ask: r`Quelle est la couleur du solide formé dans l’expérience 1 ? Écris l’équation-bilan.`,
        steps: [r`Le cuivre rouge se recouvre d’oxyde de cuivre(II) CuO, de couleur noire.`, r`2 Cu + O₂ → 2 CuO.`],
        check: { options: ['Noir ; 2 Cu + O₂ → 2 CuO', 'Bleu ; Cu + O₂ → CuO₂', 'Rouge ; 2 Cu + O₂ → 2 CuO', 'Vert ; Cu + O → CuO'], correct: 0 },
      },
      {
        ask: r`Quelle masse d’oxyde de cuivre obtient-on dans l’expérience 1 ?`,
        steps: [r`Loi de Lavoisier : la masse se conserve au cours d’une réaction chimique.`, r`$m(\text{CuO})=2{,}54+0{,}64=3{,}18$ g.`],
        check: { options: [r`$3{,}18$ g`, r`$1{,}90$ g`, r`$2{,}54$ g`, r`$0{,}64$ g`], correct: 0 },
      },
      {
        ask: r`Qu’observe-t-on dans l’expérience 2 ? Quel gaz se forme ?`,
        steps: [r`Le solide noir redevient rouge : le carbone régénère le cuivre métal.`, r`Le gaz formé est le dioxyde de carbone CO₂ : il trouble l’eau de chaux.`],
        check: { options: ['Cuivre rouge régénéré ; CO₂', 'Solide bleu ; O₂', 'Solide blanc ; H₂', 'Rien ne change ; aucun gaz'], correct: 0 },
      },
      {
        ask: r`Qu’observe-t-on dans l’expérience 3 ? Que conclure de ces expériences ?`,
        steps: [r`Un dépôt rouge de cuivre se forme sur le clou et la solution devient vert pâle (ions Fe²⁺).`, r`Le cuivre change de forme (métal, oxyde, ion) mais ne disparaît jamais : l’élément cuivre se conserve.`],
        check: { options: ['Dépôt rouge ; l’élément cuivre se conserve', 'Dépôt rouge ; le fer devient du cuivre', 'Aucun dépôt ; le cuivre disparaît', 'Dépôt noir ; l’élément cuivre est détruit'], correct: 0 },
      },
    ],
  },

  [`${AC1}_p2`]: {
    id: `${AC1}_p2_devoir`,
    statement: r`On considère : le diazote N₂, l’ammoniac NH₃, le zinc Zn, le saccharose C₁₂H₂₂O₁₁, l’ozone O₃, le dioxygène O₂ et le chlorure de potassium KCl.`,
    questions: [
      {
        ask: r`Quels sont les corps purs simples de la liste ?`,
        steps: [r`Un corps pur simple ne contient qu’un seul élément.`, r`N₂, Zn, O₃ et O₂.`],
        check: { options: ['N₂, Zn, O₃ et O₂', 'N₂ et Zn seulement', 'NH₃, KCl et C₁₂H₂₂O₁₁', 'Zn et KCl'], correct: 0 },
      },
      {
        ask: r`Quels sont les corps purs composés ?`,
        steps: [r`Un corps pur composé contient plusieurs éléments.`, r`NH₃ (N, H), C₁₂H₂₂O₁₁ (C, H, O) et KCl (K, Cl).`],
        check: { options: ['NH₃, C₁₂H₂₂O₁₁ et KCl', 'N₂, O₂ et O₃', 'Zn et KCl', 'NH₃ seulement'], correct: 0 },
      },
      {
        ask: r`Combien d’éléments et combien d’atomes contient une molécule de saccharose ?`,
        steps: [r`Éléments : carbone, hydrogène et oxygène, soit $3$.`, r`Atomes : $12+22+11=45$.`],
        check: { options: ['3 éléments ; 45 atomes', '3 éléments ; 3 atomes', '45 éléments ; 45 atomes', '2 éléments ; 34 atomes'], correct: 0 },
      },
      {
        ask: r`Que représentent O₂ et O₃ l’un par rapport à l’autre ?`,
        steps: [r`Ce sont deux corps simples différents formés du même élément, l’oxygène.`, r`On les appelle des variétés allotropiques de l’oxygène.`],
        check: { options: ['Deux variétés du même élément oxygène', 'Deux éléments différents', 'Deux corps composés', 'Deux isotopes de l’azote'], correct: 0 },
      },
    ],
  },

  [`${AC1}_p3`]: {
    id: `${AC1}_p3_devoir`,
    statement: r`Le symbole d’un élément commence par une majuscule, suivie éventuellement d’une minuscule ; il vient souvent du nom latin. Noms latins utiles : argentum (argent), plumbum (plomb), stannum (étain).`,
    questions: [
      {
        ask: r`Donne les symboles de l’argent, du plomb et de l’étain.`,
        steps: [r`Argentum → Ag ; plumbum → Pb.`, r`Stannum → Sn.`],
        check: { options: ['Ag, Pb, Sn', 'Ar, Pl, Et', 'AG, PB, SN', 'Ag, Po, St'], correct: 0 },
      },
      {
        ask: r`Laquelle de ces écritures du chlore est correcte : Cl, CL, cl, cL ?`,
        steps: [r`La première lettre est une majuscule, la seconde une minuscule.`, r`Seule l’écriture Cl est correcte.`],
        check: { options: ['Cl', 'CL', 'cl', 'cL'], correct: 0 },
      },
      {
        ask: r`Quelle différence y a-t-il entre « Cs » et « CS » ?`,
        steps: [r`Cs (majuscule + minuscule) est le symbole d’un seul élément : le césium.`, r`CS (deux majuscules) associe deux éléments : le carbone C et le soufre S.`],
        check: { options: ['Cs : un élément ; CS : deux éléments', 'Aucune différence', 'CS : un élément ; Cs : deux éléments', 'Les deux désignent le soufre'], correct: 0 },
      },
      {
        ask: r`Le carbone, le calcium et le cadmium commencent tous par « C ». Quels sont leurs symboles ?`,
        steps: [r`Le carbone garde la seule lettre C.`, r`On ajoute une minuscule pour les autres : Ca (calcium), Cd (cadmium).`],
        check: { options: ['C, Ca, Cd', 'C, Cl, Cm', 'Ca, C, Cd', 'CA, CD, C'], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 2nde A — Physique, leçon 1 : Le mouvement
  // ===========================================================================
  [`${AP1}_p1`]: {
    id: `${AP1}_p1_devoir`,
    statement: r`Yao est assis dans un taxi qui roule ; Ama l’attend, debout sur le trottoir. On veut aussi étudier un avion qui décolle, la Lune qui tourne autour de la Terre et la Terre qui tourne autour du Soleil.`,
    questions: [
      {
        ask: r`Quel est l’état de Yao par rapport au taxi, puis par rapport à Ama ?`,
        steps: [r`Par rapport au taxi, la position de Yao ne change pas : il est au repos.`, r`Par rapport à Ama, il s’éloigne : il est en mouvement. Le mouvement est relatif.`],
        check: { options: ['Au repos, puis en mouvement', 'En mouvement dans les deux cas', 'Au repos dans les deux cas', 'En mouvement, puis au repos'], correct: 0 },
      },
      {
        ask: r`Quel référentiel choisir pour étudier l’avion qui décolle ?`,
        steps: [r`Le mouvement se fait près du sol et dure peu de temps.`, r`On choisit le référentiel terrestre.`],
        check: { options: ['Terrestre', 'Géocentrique', 'Héliocentrique', 'Celui de l’avion'], correct: 0 },
      },
      {
        ask: r`Quel référentiel choisir pour la Lune autour de la Terre ?`,
        steps: [r`Pour un astre qui tourne autour de la Terre, on prend le référentiel centré sur la Terre.`, r`C’est le référentiel géocentrique.`],
        check: { options: ['Géocentrique', 'Terrestre', 'Héliocentrique', 'Celui de la Lune'], correct: 0 },
      },
      {
        ask: r`Quel référentiel choisir pour la Terre autour du Soleil ?`,
        steps: [r`On prend le référentiel centré sur le Soleil, avec des axes dirigés vers des étoiles fixes.`, r`C’est le référentiel héliocentrique.`],
        check: { options: ['Héliocentrique', 'Géocentrique', 'Terrestre', 'Celui de la Terre'], correct: 0 },
      },
    ],
  },

  [`${AP1}_p2`]: {
    id: `${AP1}_p2_devoir`,
    statement: r`Dans un repère orthonormé $(O\,;\vec i,\vec j)$ (unité : le mètre), un mobile se trouve au point $M(5\,;12)$. Un autre mobile passe de $M_1(-1\,;2)$ à $M_2(5\,;10)$. Par ailleurs, on observe l’extrémité d’une pale d’un ventilateur de plafond en marche.`,
    questions: [
      {
        ask: r`Écris le vecteur-position $\overrightarrow{OM}$.`,
        steps: [r`$\overrightarrow{OM}=x\,\vec i+y\,\vec j$.`, r`$\overrightarrow{OM}=5\,\vec i+12\,\vec j$.`],
        check: { options: [r`$5\,\vec i+12\,\vec j$`, r`$12\,\vec i+5\,\vec j$`, r`$17\,\vec i$`, r`$5\,\vec i-12\,\vec j$`], correct: 0 },
      },
      {
        ask: r`Calcule la distance $OM$.`,
        steps: [r`$OM=\sqrt{5^2+12^2}=\sqrt{25+144}=\sqrt{169}$.`, r`$OM=13$ m.`],
        check: { options: [r`$13$ m`, r`$17$ m`, r`$169$ m`, r`$7$ m`], correct: 0 },
      },
      {
        ask: r`Donne les composantes du vecteur-déplacement $\overrightarrow{M_1M_2}$ et sa longueur.`,
        steps: [r`$\overrightarrow{M_1M_2}\left(5-(-1)\,;10-2\right)=(6\,;8)$.`, r`Longueur : $\sqrt{36+64}=\sqrt{100}=10$ m.`],
        check: { options: [r`$(6\,;8)$ ; $10$ m`, r`$(4\,;8)$ ; $12$ m`, r`$(6\,;8)$ ; $14$ m`, r`$(-6\,;-8)$ ; $-10$ m`], correct: 0 },
      },
      {
        ask: r`Quelle est la trajectoire de l’extrémité de la pale par rapport au plafond ?`,
        steps: [r`L’extrémité reste à la même distance de l’axe de rotation.`, r`Sa trajectoire est un cercle : elle est circulaire.`],
        check: { options: ['Circulaire', 'Rectiligne', 'Curviligne quelconque', 'Un point'], correct: 0 },
      },
    ],
  },

  [`${AP1}_p3`]: {
    id: `${AP1}_p3_devoir`,
    statement: r`1) Un car parcourt $45$ km en $30$ min. 2) Un cycliste roule à $15$ m/s. 3) Sur un enregistrement de durée $\tau=40$ ms entre deux points, on mesure $M_2M_4=4{,}8$ cm. On rappelle : $1$ m/s $=3{,}6$ km/h.`,
    questions: [
      {
        ask: r`Calcule la vitesse moyenne du car en km/h, puis en m/s.`,
        steps: [r`$V_m=\dfrac{45\text{ km}}{0{,}5\text{ h}}=90$ km/h.`, r`$\dfrac{90}{3{,}6}=25$ m/s.`],
        check: { options: [r`$90$ km/h, soit $25$ m/s`, r`$1{,}5$ km/h, soit $0{,}42$ m/s`, r`$90$ km/h, soit $324$ m/s`, r`$22{,}5$ km/h, soit $6{,}25$ m/s`], correct: 0 },
      },
      {
        ask: r`Convertis la vitesse du cycliste en km/h.`,
        steps: [r`On multiplie par $3{,}6$.`, r`$15\times 3{,}6=54$ km/h.`],
        check: { options: [r`$54$ km/h`, r`$4{,}2$ km/h`, r`$18{,}6$ km/h`, r`$540$ km/h`], correct: 0 },
      },
      {
        ask: r`Calcule la vitesse instantanée $v_3$ au point $M_3$.`,
        steps: [r`$v_3=\dfrac{M_2M_4}{2\tau}=\dfrac{0{,}048}{0{,}080}$.`, r`$v_3=0{,}60$ m/s.`],
        check: { options: [r`$0{,}60$ m/s`, r`$1{,}2$ m/s`, r`$0{,}12$ m/s`, r`$60$ m/s`], correct: 0 },
      },
      {
        ask: r`Quelles sont la direction et le sens du vecteur-vitesse en $M_3$ ?`,
        steps: [r`Le vecteur-vitesse est tangent à la trajectoire au point considéré.`, r`Il est orienté dans le sens du mouvement.`],
        check: { options: ['Tangent à la trajectoire, dans le sens du mouvement', 'Perpendiculaire à la trajectoire', 'Toujours vertical', 'Tangent, dans le sens contraire du mouvement'], correct: 0 },
      },
    ],
  },

  [`${AP1}_p4`]: {
    id: `${AP1}_p4_devoir`,
    statement: r`1) Un palet laisse des points alignés, espacés régulièrement de $1{,}8$ cm, toutes les $\tau=50$ ms. 2) Pour une bille qui roule en ligne droite, on calcule $v_2=0{,}40$ m/s, $v_4=0{,}70$ m/s et $v_6=1{,}00$ m/s. 3) Un taxi freine en ligne droite pour s’arrêter.`,
    questions: [
      {
        ask: r`Quel est le mouvement du palet ? Calcule sa vitesse.`,
        steps: [r`Points alignés et équidistants : mouvement rectiligne uniforme.`, r`$v=\dfrac{0{,}018}{0{,}050}=0{,}36$ m/s.`],
        check: { options: [r`MRU ; $0{,}36$ m/s`, r`MRU ; $0{,}9$ m/s`, r`Accéléré ; $0{,}36$ m/s`, r`MRU ; $36$ m/s`], correct: 0 },
      },
      {
        ask: r`Quel est le mouvement de la bille ? Justifie.`,
        steps: [r`$v_4-v_2=0{,}30$ m/s et $v_6-v_4=0{,}30$ m/s : la vitesse augmente toujours de la même quantité.`, r`Le mouvement est rectiligne uniformément varié (accéléré).`],
        check: { options: ['Rectiligne uniformément accéléré', 'Rectiligne uniforme', 'Rectiligne ralenti', 'Circulaire uniforme'], correct: 0 },
      },
      {
        ask: r`Quel est le mouvement du taxi pendant le freinage ?`,
        steps: [r`Trajectoire droite et vitesse qui diminue.`, r`Mouvement rectiligne décéléré (ralenti).`],
        check: { options: ['Rectiligne décéléré', 'Rectiligne accéléré', 'Rectiligne uniforme', 'Circulaire'], correct: 0 },
      },
      {
        ask: r`Dans le mouvement de la bille, quelles caractéristiques du vecteur-vitesse restent les mêmes ?`,
        steps: [r`La trajectoire est une droite : la direction ne change pas, et le sens non plus.`, r`Seule la norme (la valeur) change.`],
        check: { options: ['La direction et le sens', 'La norme seulement', 'Toutes les caractéristiques', 'Aucune'], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 2nde A — Chimie, leçon 2 : Structure de l'atome
  // ===========================================================================
  [`${AC2}_p1`]: {
    id: `${AC2}_p1_devoir`,
    statement: r`Le noyau d’un atome de fer contient $26$ protons. Charge élémentaire : $e=1{,}6\times 10^{-19}$ C. Le noyau d’un autre atome Y porte la charge $Q=+22{,}4\times 10^{-19}$ C.`,
    questions: [
      {
        ask: r`Combien d’électrons possède l’atome de fer ?`,
        steps: [r`Un atome est neutre : il a autant d’électrons que de protons.`, r`$26$ électrons.`],
        check: { options: ['$26$', '$52$', '$13$', '$30$'], correct: 0 },
      },
      {
        ask: r`Calcule la charge du noyau de fer.`,
        steps: [r`$Q=26\times 1{,}6\times 10^{-19}$.`, r`$Q=41{,}6\times 10^{-19}=4{,}16\times 10^{-18}$ C.`],
        check: { options: [r`$4{,}16\times 10^{-18}$ C`, r`$1{,}6\times 10^{-19}$ C`, r`$-4{,}16\times 10^{-18}$ C`, r`$2{,}6\times 10^{-18}$ C`], correct: 0 },
      },
      {
        ask: r`Combien de protons contient le noyau de l’atome Y ?`,
        steps: [r`$\dfrac{Q}{e}=\dfrac{22{,}4\times 10^{-19}}{1{,}6\times 10^{-19}}$.`, r`$14$ protons.`],
        check: { options: ['$14$', '$22$', '$16$', '$224$'], correct: 0 },
      },
      {
        ask: r`Quelle est la charge électrique totale de l’atome de fer ? Pourquoi ?`,
        steps: [r`Charge des protons : $+4{,}16\times 10^{-18}$ C ; charge des électrons : $-4{,}16\times 10^{-18}$ C. Les neutrons ne sont pas chargés.`, r`Total : $0$ C. L’atome est électriquement neutre.`],
        check: { options: [r`$0$ C : l’atome est neutre`, r`$+4{,}16\times 10^{-18}$ C`, r`$-4{,}16\times 10^{-18}$ C`, r`$+8{,}32\times 10^{-18}$ C`], correct: 0 },
      },
    ],
  },

  [`${AC2}_p2`]: {
    id: `${AC2}_p2_devoir`,
    statement: r`On considère les nucléides ³¹₁₅P, ⁴⁰₂₀Ca, ¹⁶₈O et ¹⁸₈O. Données : $Z(\text{Mg})=12$, $Z(\text{Al})=13$, $Z(\text{Si})=14$.`,
    questions: [
      {
        ask: r`Donne le nombre de protons et de neutrons du noyau ³¹₁₅P.`,
        steps: [r`$Z=15$ protons.`, r`$N=A-Z=31-15=16$ neutrons.`],
        check: { options: ['15 protons, 16 neutrons', '16 protons, 15 neutrons', '15 protons, 31 neutrons', '31 protons, 15 neutrons'], correct: 0 },
      },
      {
        ask: r`Combien de neutrons contient le noyau ⁴⁰₂₀Ca ?`,
        steps: [r`$N=40-20$.`, r`$N=20$ neutrons.`],
        check: { options: ['20', '40', '60', '10'], correct: 0 },
      },
      {
        ask: r`¹⁶₈O et ¹⁸₈O sont-ils des isotopes ? Justifie.`,
        steps: [r`Même $Z=8$ : même élément, l’oxygène.`, r`$A$ différents ($16$ et $18$), donc $8$ et $10$ neutrons : ce sont des isotopes.`],
        check: { options: [r`Oui : même $Z$, $A$ différents`, r`Non : $A$ différents`, r`Non : $Z$ différents`, r`Oui : même nombre de neutrons`], correct: 0 },
      },
      {
        ask: r`Un atome a $14$ neutrons et $A=27$. Quel est son numéro atomique ? De quel élément s’agit-il ?`,
        steps: [r`$Z=A-N=27-14=13$.`, r`$Z=13$ : c’est l’aluminium.`],
        check: { options: [r`$Z=13$ : aluminium`, r`$Z=14$ : silicium`, r`$Z=41$ : inconnu`, r`$Z=12$ : magnésium`], correct: 0 },
      },
    ],
  },

  [`${AC2}_p3`]: {
    id: `${AC2}_p3_devoir`,
    statement: r`Masse d’un nucléon : $m_p\approx m_n=1{,}67\times 10^{-27}$ kg. On étudie l’atome de carbone ¹²₆C. Le rayon d’un atome vaut environ $1{,}0\times 10^{-10}$ m et celui d’un noyau environ $2{,}5\times 10^{-15}$ m.`,
    questions: [
      {
        ask: r`Où est concentrée la masse de l’atome ? Calcule la masse approchée d’un atome de carbone 12.`,
        steps: [r`Presque toute la masse est dans le noyau (les électrons sont environ $1\,836$ fois plus légers qu’un nucléon).`, r`$m\approx A\times m_p=12\times 1{,}67\times 10^{-27}\approx 2{,}00\times 10^{-26}$ kg.`],
        check: { options: [r`Dans le noyau ; $2{,}00\times 10^{-26}$ kg`, r`Dans les électrons ; $2{,}00\times 10^{-26}$ kg`, r`Dans le noyau ; $1{,}00\times 10^{-26}$ kg`, r`Dans le noyau ; $1{,}67\times 10^{-27}$ kg`], correct: 0 },
      },
      {
        ask: r`Combien d’atomes contient un morceau de $12$ g de carbone 12 ?`,
        steps: [r`$12$ g $=1{,}2\times 10^{-2}$ kg.`, r`$N=\dfrac{1{,}2\times 10^{-2}}{2{,}00\times 10^{-26}}=6{,}0\times 10^{23}$ atomes.`],
        check: { options: [r`$6{,}0\times 10^{23}$`, r`$6{,}0\times 10^{24}$`, r`$2{,}4\times 10^{-25}$`, r`$1{,}2\times 10^{23}$`], correct: 0 },
      },
      {
        ask: r`Combien de fois l’atome est-il plus grand que son noyau ?`,
        steps: [r`$\dfrac{1{,}0\times 10^{-10}}{2{,}5\times 10^{-15}}=0{,}4\times 10^{5}$.`, r`Soit $4\times 10^4=40\,000$ fois.`],
        check: { options: [r`$40\,000$ fois`, r`$4\,000$ fois`, r`$2{,}5\times 10^{25}$ fois`, r`$250$ fois`], correct: 0 },
      },
      {
        ask: r`Si le noyau était un grain de sable de rayon $1$ mm, quel serait le rayon de l’atome ? Que conclure ?`,
        steps: [r`$1\times 40\,000=40\,000$ mm $=40$ m.`, r`L’atome est essentiellement fait de vide : sa structure est lacunaire.`],
        check: { options: [r`$40$ m ; structure lacunaire`, r`$4$ cm ; atome plein`, r`$40$ km ; structure lacunaire`, r`$40$ m ; atome plein`], correct: 0 },
      },
    ],
  },

  [`${AC2}_p4`]: {
    id: `${AC2}_p4_devoir`,
    statement: r`Numéros atomiques : fluor $Z=9$, aluminium $Z=13$, phosphore $Z=15$. La couche K contient au plus $2$ électrons, la couche L au plus $8$.`,
    questions: [
      {
        ask: r`Écris la formule électronique de l’aluminium. Combien a-t-il d’électrons externes ?`,
        steps: [r`$13=2+8+3$ : Al : K² L⁸ M³.`, r`$3$ électrons sur la couche externe M.`],
        check: { options: ['K² L⁸ M³ ; 3', 'K² L¹¹ ; 11', 'K³ L⁸ M² ; 2', 'K² L⁸ M³ ; 13'], correct: 0 },
      },
      {
        ask: r`Écris la formule électronique du fluor.`,
        steps: [r`$9=2+7$.`, r`F : K² L⁷.`],
        check: { options: ['K² L⁷', 'K² L⁸ M¹', 'K⁹', 'K¹ L⁸'], correct: 0 },
      },
      {
        ask: r`Décris la représentation de Lewis de l’atome de fluor.`,
        steps: [r`$7$ électrons externes répartis sur $4$ côtés : $7=2+2+2+1$.`, r`$3$ doublets (tirets) et $1$ électron célibataire (point).`],
        check: { options: ['3 doublets et 1 électron célibataire', '7 électrons célibataires', '2 doublets et 3 célibataires', '1 doublet et 5 célibataires'], correct: 0 },
      },
      {
        ask: r`Écris la formule électronique du phosphore et décris sa représentation de Lewis.`,
        steps: [r`$15=2+8+5$ : P : K² L⁸ M⁵.`, r`$5=2+1+1+1$ : $1$ doublet et $3$ électrons célibataires.`],
        check: { options: ['K² L⁸ M⁵ ; 1 doublet et 3 célibataires', 'K² L⁸ M⁵ ; 5 célibataires', 'K² L¹³ ; 1 doublet', 'K² L⁸ M⁵ ; 2 doublets et 1 célibataire'], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 2nde A — Physique, leçon 2 : Équilibre d'un solide soumis à deux forces
  // ===========================================================================
  [`${AP2}_p1`]: {
    id: `${AP2}_p1_devoir`,
    statement: r`1) Un solide est soumis à deux forces de $8$ N, opposées et portées par la même droite. 2) Un autre solide est soumis à deux forces opposées de même droite, de $12$ N et $9$ N. 3) On représente une force de $10$ N avec l’échelle $1$ cm pour $4$ N. 4) Un livre immobile sur une table a un poids de $12$ N.`,
    questions: [
      {
        ask: r`Le premier solide peut-il être en équilibre ? Justifie.`,
        steps: [r`Conditions : même droite d’action, sens opposés, même intensité, soit $\vec F_1+\vec F_2=\vec 0$.`, r`Les trois conditions sont remplies : oui.`],
        check: { options: ['Oui, les trois conditions sont remplies', 'Non, les forces sont opposées', 'Non, il faut trois forces', 'Oui, mais seulement s’il bouge'], correct: 0 },
      },
      {
        ask: r`Le deuxième solide est-il en équilibre ?`,
        steps: [r`Les intensités sont différentes : $12$ N $\neq 9$ N.`, r`$\vec F_1+\vec F_2\neq\vec 0$ : il n’est pas en équilibre.`],
        check: { options: [r`Non : $12\neq 9$`, r`Oui : même droite d’action`, r`Oui : sens opposés`, r`Non : les forces sont trop grandes`], correct: 0 },
      },
      {
        ask: r`Quelle doit être la longueur de la flèche représentant $10$ N ?`,
        steps: [r`Longueur $=\dfrac{10}{4}$.`, r`$2{,}5$ cm.`],
        check: { options: [r`$2{,}5$ cm`, r`$40$ cm`, r`$4$ cm`, r`$0{,}4$ cm`], correct: 0 },
      },
      {
        ask: r`Donne les caractéristiques de la réaction de la table sur le livre.`,
        steps: [r`Le livre est en équilibre sous deux forces : $\vec P+\vec R=\vec 0$.`, r`$\vec R$ est verticale, vers le haut, d’intensité $12$ N.`],
        check: { options: [r`Verticale, vers le haut, $12$ N`, r`Verticale, vers le bas, $12$ N`, r`Horizontale, $12$ N`, r`Verticale, vers le haut, $6$ N`], correct: 0 },
      },
    ],
  },

  [`${AP2}_p2`]: {
    id: `${AP2}_p2_devoir`,
    statement: r`On prendra $g=10$ N/kg. 1) Un sac de riz de $2{,}5$ kg est posé sur une table horizontale. 2) Une boule de $250$ g est suspendue immobile à un fil. 3) Un bouchon de liège de $20$ g flotte, immobile, à la surface de l’eau. 4) Une caisse est immobile sur un plan incliné.`,
    questions: [
      {
        ask: r`Calcule la réaction de la table sur le sac de riz.`,
        steps: [r`$P=m\,g=2{,}5\times 10=25$ N.`, r`À l’équilibre, $R=P=25$ N (verticale, vers le haut).`],
        check: { options: [r`$25$ N`, r`$2{,}5$ N`, r`$250$ N`, r`$0{,}25$ N`], correct: 0 },
      },
      {
        ask: r`Calcule la tension du fil et donne sa direction et son sens.`,
        steps: [r`$P=0{,}250\times 10=2{,}5$ N, donc $T=2{,}5$ N.`, r`La tension est verticale, dirigée vers le haut (vers le point d’attache).`],
        check: { options: [r`$2{,}5$ N, verticale vers le haut`, r`$2{,}5$ N, verticale vers le bas`, r`$2\,500$ N, verticale vers le haut`, r`$25$ N, horizontale`], correct: 0 },
      },
      {
        ask: r`Calcule la poussée d’Archimède sur le bouchon.`,
        steps: [r`Le bouchon flotte en équilibre : $P_A=P=m\,g$.`, r`$P_A=0{,}020\times 10=0{,}20$ N, verticale vers le haut.`],
        check: { options: [r`$0{,}20$ N`, r`$20$ N`, r`$2{,}0$ N`, r`$0$ N`], correct: 0 },
      },
      {
        ask: r`La caisse pourrait-elle rester immobile si le plan était parfaitement lisse ? En quoi se décompose la réaction d’un plan rugueux ?`,
        steps: [r`Sur un plan lisse, la réaction est perpendiculaire au plan : elle ne peut pas compenser le poids, la caisse glisse.`, r`Sur un plan rugueux, $\vec R=\vec R_N+\vec f$ : une réaction normale et une force de frottement.`],
        check: { options: ['Non ; réaction normale + frottement', 'Oui ; réaction normale seulement', 'Non ; poids + tension', 'Oui ; frottement seulement'], correct: 0 },
      },
    ],
  },

  [`${AP2}_p3`]: {
    id: `${AP2}_p3_devoir`,
    statement: r`On observe quatre situations : un pendule (bille suspendue à un fil), un crayon tenu debout sur sa pointe, un ballon posé sur un sol plat et horizontal, et une planche suspendue à un clou.`,
    questions: [
      {
        ask: r`Quel est le type d’équilibre du pendule ?`,
        steps: [r`Écarté légèrement, il oscille puis revient à sa position.`, r`Équilibre stable.`],
        check: { options: ['Stable', 'Instable', 'Indifférent', 'Aucun équilibre'], correct: 0 },
      },
      {
        ask: r`Quel est le type d’équilibre du crayon sur sa pointe ?`,
        steps: [r`Au moindre écart, il tombe et ne revient pas.`, r`Équilibre instable.`],
        check: { options: ['Instable', 'Stable', 'Indifférent', 'Aucun équilibre'], correct: 0 },
      },
      {
        ask: r`Quel est le type d’équilibre du ballon sur le sol plat ?`,
        steps: [r`Déplacé, il reste en équilibre dans sa nouvelle position.`, r`Équilibre indifférent.`],
        check: { options: ['Indifférent', 'Stable', 'Instable', 'Aucun équilibre'], correct: 0 },
      },
      {
        ask: r`Où doit se trouver le centre de gravité de la planche pour que son équilibre soit stable ?`,
        steps: [r`Le solide suspendu revient à sa position si son centre de gravité G est sous l’axe.`, r`G doit être sur la verticale de l’axe, en dessous de celui-ci.`],
        check: { options: ['Sous l’axe de suspension', 'Au-dessus de l’axe', 'Sur l’axe exactement, toujours', 'N’importe où'], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 2nde A — Chimie, leçon 3 : Classification périodique des éléments
  // ===========================================================================
  [`${AC3}_p1`]: {
    id: `${AC3}_p1_devoir`,
    statement: r`Dans la classification périodique simplifiée (les $18$ premiers éléments), on étudie le silicium Si ($Z=14$), le béryllium Be ($Z=4$) et les deux isotopes du chlore ³⁵Cl et ³⁷Cl ($Z=17$).`,
    questions: [
      {
        ask: r`Écris la formule électronique du silicium et donne sa place (période, colonne).`,
        steps: [r`$14=2+8+4$ : Si : K² L⁸ M⁴.`, r`$3$ couches occupées → période $3$ ; $4$ électrons externes → colonne $4$.`],
        check: { options: ['K² L⁸ M⁴ ; période 3, colonne 4', 'K² L⁸ M⁴ ; période 4, colonne 3', 'K² L¹² ; période 2, colonne 12', 'K² L⁸ M⁴ ; période 3, colonne 14'], correct: 0 },
      },
      {
        ask: r`Donne la place du béryllium.`,
        steps: [r`Be : K² L² ($4=2+2$).`, r`$2$ couches → période $2$ ; $2$ électrons externes → colonne $2$.`],
        check: { options: ['Période 2, colonne 2', 'Période 1, colonne 4', 'Période 2, colonne 4', 'Période 4, colonne 2'], correct: 0 },
      },
      {
        ask: r`Un élément se trouve à la période $2$, colonne $3$. Quel est son numéro atomique ?`,
        steps: [r`Période $2$ : couches K et L ; colonne $3$ : $3$ électrons externes. Formule K² L³.`, r`$Z=2+3=5$ (c’est le bore B).`],
        check: { options: [r`$Z=5$`, r`$Z=6$`, r`$Z=23$`, r`$Z=3$`], correct: 0 },
      },
      {
        ask: r`Les isotopes ³⁵Cl et ³⁷Cl occupent-ils la même case ? Pourquoi ?`,
        steps: [r`Les éléments sont rangés par numéro atomique $Z$ croissant, pas par nombre de masse.`, r`Même $Z=17$ : même élément, donc même case.`],
        check: { options: [r`Oui : même $Z$`, r`Non : $A$ différents`, r`Non : nombres de neutrons différents`, r`Oui : même nombre de neutrons`], correct: 0 },
      },
    ],
  },

  [`${AC3}_p2`]: {
    id: `${AC3}_p2_devoir`,
    statement: r`Le lithium Li ($Z=3$) est un métal alcalin ; le béryllium Be ($Z=4$) est un métal alcalino-terreux. On place un petit morceau de lithium dans un cristallisoir d’eau contenant quelques gouttes de phénolphtaléine : un gaz se dégage et la solution devient rose.`,
    questions: [
      {
        ask: r`Écris la formule électronique du lithium. Quel ion forme-t-il ?`,
        steps: [r`Li : K² L¹ : un seul électron externe.`, r`Il le perd pour avoir la structure de l’hélium (duet) : ion Li⁺.`],
        check: { options: ['K² L¹ ; Li⁺', 'K² L¹ ; Li⁻', 'K³ ; Li³⁺', 'K² L¹ ; Li²⁺'], correct: 0 },
      },
      {
        ask: r`Quel gaz se dégage ? Que montre la couleur rose ?`,
        steps: [r`Le gaz est du dihydrogène H₂ (il produit une petite détonation à la flamme).`, r`La phénolphtaléine rose montre que la solution est basique (ions hydroxyde OH⁻).`],
        check: { options: ['H₂ ; solution basique', 'O₂ ; solution acide', 'CO₂ ; solution neutre', 'H₂ ; solution acide'], correct: 0 },
      },
      {
        ask: r`Écris l’équation-bilan de la réaction du lithium avec l’eau.`,
        steps: [r`Il se forme de l’hydroxyde de lithium LiOH et du dihydrogène.`, r`2 Li + 2 H₂O → 2 LiOH + H₂.`],
        check: { options: ['2 Li + 2 H₂O → 2 LiOH + H₂', 'Li + H₂O → LiO + H₂', '2 Li + H₂O → Li₂O + O₂', 'Li + 2 H₂O → LiOH + 2 H₂'], correct: 0 },
      },
      {
        ask: r`Combien d’électrons externes possède le béryllium ? Quel ion forme-t-il ?`,
        steps: [r`Be : K² L² : $2$ électrons externes, comme tous les alcalino-terreux.`, r`Il les perd : ion Be²⁺.`],
        check: { options: ['2 ; Be²⁺', '4 ; Be⁴⁺', '2 ; Be²⁻', '1 ; Be⁺'], correct: 0 },
      },
    ],
  },

  [`${AC3}_p3`]: {
    id: `${AC3}_p3_devoir`,
    statement: r`Le brome Br et l’iode I sont des halogènes. À température ordinaire, le dibrome est un liquide rouge brun et le diiode un solide gris violacé. Le krypton Kr est un gaz rare.`,
    questions: [
      {
        ask: r`Combien d’électrons externes possède un atome de brome ? Quel ion forme-t-il ?`,
        steps: [r`Comme tous les halogènes, il a $7$ électrons externes.`, r`Il gagne $1$ électron pour respecter l’octet : ion bromure Br⁻.`],
        check: { options: ['7 ; Br⁻', '7 ; Br⁺', '1 ; Br⁺', '8 ; Br²⁻'], correct: 0 },
      },
      {
        ask: r`Sous quelle forme se trouvent le brome et l’iode à l’état de corps simples ?`,
        steps: [r`Les halogènes forment des molécules diatomiques.`, r`Br₂ (liquide) et I₂ (solide).`],
        check: { options: ['Br₂ et I₂', 'Br et I', 'Br₃ et I₃', 'Br⁻ et I⁻'], correct: 0 },
      },
      {
        ask: r`Le potassium donne l’ion K⁺. Quelle est la formule du bromure de potassium ?`,
        steps: [r`Ions K⁺ et Br⁻ : une charge $+1$ compense une charge $-1$.`, r`KBr.`],
        check: { options: ['KBr', 'K₂Br', 'KBr₂', 'K₇Br'], correct: 0 },
      },
      {
        ask: r`Combien d’électrons externes possède le krypton ? Pourquoi est-il très peu réactif ?`,
        steps: [r`Les gaz rares (sauf l’hélium) ont $8$ électrons externes.`, r`Cette couche externe saturée (octet) est très stable : il ne cherche ni à gagner ni à perdre d’électrons.`],
        check: { options: ['8 ; sa couche externe est saturée', '2 ; il est trop léger', '7 ; il est diatomique', '1 ; il perd facilement un électron'], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 2nde A — Chimie, leçon 4 : Ions et molécules
  // ===========================================================================
  [`${AC4}_p1`]: {
    id: `${AC4}_p1_devoir`,
    statement: r`Numéros atomiques : béryllium $Z=4$, fluor $Z=9$, potassium $Z=19$. Formules électroniques : Be : K² L² ; F : K² L⁷ ; K : K² L⁸ M⁸ N¹.`,
    questions: [
      {
        ask: r`Quel ion forme l’atome de potassium ? Combien d’électrons possède cet ion ?`,
        steps: [r`Il perd son unique électron externe : ion K⁺ (structure K² L⁸ M⁸, celle de l’argon).`, r`Nombre d’électrons : $19-1=18$.`],
        check: { options: ['K⁺ ; 18 électrons', 'K⁻ ; 20 électrons', 'K⁺ ; 19 électrons', 'K⁺ ; 20 électrons'], correct: 0 },
      },
      {
        ask: r`Quel ion forme l’atome de fluor ? Écris sa formule électronique.`,
        steps: [r`Il gagne $1$ électron pour avoir $8$ électrons externes : ion F⁻.`, r`F⁻ : K² L⁸ (structure du néon).`],
        check: { options: ['F⁻ : K² L⁸', 'F⁺ : K² L⁶', 'F⁻ : K² L⁷', 'F⁷⁺ : K²'], correct: 0 },
      },
      {
        ask: r`Quel ion forme le béryllium ? Quelle règle respecte-t-il ?`,
        steps: [r`Il perd ses $2$ électrons externes : ion Be²⁺ de structure K².`, r`Il a alors $2$ électrons sur sa couche externe, comme l’hélium : règle du duet.`],
        check: { options: ['Be²⁺ ; règle du duet', 'Be²⁺ ; règle de l’octet', 'Be⁶⁻ ; règle de l’octet', 'Be⁺ ; règle du duet'], correct: 0 },
      },
      {
        ask: r`Parmi K⁺, F⁻ et Be²⁺, lesquels sont des cations ?`,
        steps: [r`Un cation est un ion positif (perte d’électrons).`, r`K⁺ et Be²⁺ ; F⁻ est un anion.`],
        check: { options: ['K⁺ et Be²⁺', 'F⁻ seulement', 'K⁺ seulement', 'Les trois'], correct: 0 },
      },
    ],
  },

  [`${AC4}_p2`]: {
    id: `${AC4}_p2_devoir`,
    statement: r`On dispose des ions suivants : K⁺, Ca²⁺, Al³⁺, NH₄⁺ (ammonium), OH⁻ (hydroxyde), O²⁻, SO₄²⁻ (sulfate) et NO₃⁻ (nitrate). Un composé ionique est électriquement neutre.`,
    questions: [
      {
        ask: r`Parmi K⁺, OH⁻, Ca²⁺ et O²⁻, lequel est un ion polyatomique ?`,
        steps: [r`Un ion polyatomique est formé de plusieurs atomes.`, r`OH⁻ (un atome O et un atome H).`],
        check: { options: ['OH⁻', 'K⁺', 'Ca²⁺', 'O²⁻'], correct: 0 },
      },
      {
        ask: r`Écris la formule du sulfate de potassium.`,
        steps: [r`Il faut $2$ ions K⁺ ($+2$) pour compenser $1$ ion SO₄²⁻ ($-2$).`, r`K₂SO₄.`],
        check: { options: ['K₂SO₄', 'KSO₄', 'K(SO₄)₂', 'K₄SO₂'], correct: 0 },
      },
      {
        ask: r`Écris la formule de l’hydroxyde de calcium.`,
        steps: [r`$1$ ion Ca²⁺ ($+2$) et $2$ ions OH⁻ ($2\times(-1)$).`, r`Ca(OH)₂ : les parenthèses montrent que tout le groupe OH est doublé.`],
        check: { options: ['Ca(OH)₂', 'CaOH₂', 'CaOH', 'Ca₂OH'], correct: 0 },
      },
      {
        ask: r`Écris la formule de l’oxyde d’aluminium et vérifie l’électroneutralité.`,
        steps: [r`Charges $+3$ et $-2$ : on croise, $2$ ions Al³⁺ et $3$ ions O²⁻ : Al₂O₃.`, r`$2\times(+3)+3\times(-2)=6-6=0$.`],
        check: { options: ['Al₂O₃', 'AlO', 'Al₃O₂', 'AlO₃'], correct: 0 },
      },
    ],
  },

  [`${AC4}_p3`]: {
    id: `${AC4}_p3_devoir`,
    statement: r`Formules électroniques : H : K¹ ; C : K² L⁴ ; S : K² L⁸ M⁶ ; Cl : K² L⁸ M⁷. On étudie les molécules H₂, Cl₂, H₂S et CCl₄ (tétrachlorure de carbone).`,
    questions: [
      {
        ask: r`Quelle est la valence du soufre ? Justifie la formule H₂S.`,
        steps: [r`$6$ électrons externes : il lui en manque $2$ pour l’octet, il a $2$ électrons célibataires : valence $2$.`, r`Il forme $2$ liaisons, chacune avec un atome H (valence $1$) : H₂S.`],
        check: { options: ['Valence 2 ; 2 liaisons S–H', 'Valence 6 ; 6 liaisons', 'Valence 1 ; 1 liaison', 'Valence 4 ; 4 liaisons'], correct: 0 },
      },
      {
        ask: r`Dans la molécule Cl₂, combien y a-t-il de doublets liants et de doublets non liants ?`,
        steps: [r`Chaque Cl met en commun son électron célibataire : $1$ doublet liant (Cl–Cl).`, r`Il reste $3$ doublets non liants sur chaque atome : $6$ en tout.`],
        check: { options: ['1 liant et 6 non liants', '2 liants et 4 non liants', '7 liants', '1 liant et 3 non liants'], correct: 0 },
      },
      {
        ask: r`Combien de liaisons forme le carbone dans CCl₄ ? Quelle est la forme de la molécule ?`,
        steps: [r`Le carbone est tétravalent : $4$ liaisons simples C–Cl.`, r`Les $4$ liaisons s’écartent au maximum : la molécule est tétraédrique.`],
        check: { options: ['4 ; tétraédrique', '4 ; plane carrée', '2 ; coudée', '3 ; linéaire'], correct: 0 },
      },
      {
        ask: r`Dans la molécule H₂, quelle règle chaque atome respecte-t-il ?`,
        steps: [r`Une liaison simple H–H : chaque atome possède alors $2$ électrons.`, r`C’est la règle du duet.`],
        check: { options: ['La règle du duet', 'La règle de l’octet', 'Aucune règle', 'La règle des 18 électrons'], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 2nde A — Chimie, leçon 5 : La mole
  // ===========================================================================
  [`${AC5}_p1`]: {
    id: `${AC5}_p1_devoir`,
    statement: r`Constante d’Avogadro : $N_A=6{,}02\times 10^{23}$ mol⁻¹. On rappelle $N=n\times N_A$.`,
    questions: [
      {
        ask: r`Combien d’atomes contient un échantillon de $1{,}5$ mol d’aluminium ?`,
        steps: [r`$N=1{,}5\times 6{,}02\times 10^{23}$.`, r`$N=9{,}03\times 10^{23}$ atomes.`],
        check: { options: [r`$9{,}03\times 10^{23}$`, r`$4{,}01\times 10^{23}$`, r`$6{,}02\times 10^{23}$`, r`$9{,}03\times 10^{22}$`], correct: 0 },
      },
      {
        ask: r`Un flacon contient $1{,}204\times 10^{24}$ molécules de dioxyde de carbone. Quelle quantité de matière cela représente-t-il ?`,
        steps: [r`$n=\dfrac{N}{N_A}=\dfrac{1{,}204\times 10^{24}}{6{,}02\times 10^{23}}$.`, r`$n=2{,}0$ mol.`],
        check: { options: [r`$2{,}0$ mol`, r`$0{,}5$ mol`, r`$20$ mol`, r`$7{,}2$ mol`], correct: 0 },
      },
      {
        ask: r`Un morceau de sucre contient $0{,}010$ mol de saccharose. Combien de molécules contient-il ?`,
        steps: [r`$N=0{,}010\times 6{,}02\times 10^{23}$.`, r`$N=6{,}02\times 10^{21}$ molécules.`],
        check: { options: [r`$6{,}02\times 10^{21}$`, r`$6{,}02\times 10^{25}$`, r`$6{,}02\times 10^{23}$`, r`$6{,}02\times 10^{20}$`], correct: 0 },
      },
      {
        ask: r`Combien d’atomes d’oxygène y a-t-il dans $0{,}5$ mol de CO₂ ?`,
        steps: [r`Chaque molécule CO₂ contient $2$ atomes O : $n(\text{O})=2\times 0{,}5=1$ mol.`, r`$N=1\times 6{,}02\times 10^{23}=6{,}02\times 10^{23}$ atomes.`],
        check: { options: [r`$6{,}02\times 10^{23}$`, r`$3{,}01\times 10^{23}$`, r`$1{,}204\times 10^{24}$`, r`$2$`], correct: 0 },
      },
    ],
  },

  [`${AC5}_p2`]: {
    id: `${AC5}_p2_devoir`,
    statement: r`Masses molaires atomiques (g/mol) : H $=1$ ; C $=12$ ; O $=16$ ; S $=32$. On étudie l’acide sulfurique H₂SO₄, le méthane CH₄ et l’ion sulfate SO₄²⁻. On rappelle $n=\dfrac{m}{M}$.`,
    questions: [
      {
        ask: r`Calcule la masse molaire de l’acide sulfurique H₂SO₄.`,
        steps: [r`$M=2\times 1+32+4\times 16$.`, r`$M=2+32+64=98$ g/mol.`],
        check: { options: [r`$98$ g/mol`, r`$49$ g/mol`, r`$50$ g/mol`, r`$66$ g/mol`], correct: 0 },
      },
      {
        ask: r`Quelle masse représentent $0{,}20$ mol d’acide sulfurique ?`,
        steps: [r`$m=n\times M=0{,}20\times 98$.`, r`$m=19{,}6$ g.`],
        check: { options: [r`$19{,}6$ g`, r`$490$ g`, r`$9{,}8$ g`, r`$0{,}002$ g`], correct: 0 },
      },
      {
        ask: r`Quelle quantité de matière contient $8{,}0$ g de méthane ?`,
        steps: [r`$M(\text{CH}_4)=12+4\times 1=16$ g/mol.`, r`$n=\dfrac{8{,}0}{16}=0{,}50$ mol.`],
        check: { options: [r`$0{,}50$ mol`, r`$2{,}0$ mol`, r`$128$ mol`, r`$0{,}62$ mol`], correct: 0 },
      },
      {
        ask: r`Quelle quantité de matière contient $1{,}6$ kg de méthane ? Quelle est la masse molaire de l’ion SO₄²⁻ ?`,
        steps: [r`$1{,}6$ kg $=1\,600$ g : $n=\dfrac{1\,600}{16}=100$ mol.`, r`$M(\text{SO}_4^{2-})=32+4\times 16=96$ g/mol (la masse des électrons est négligeable).`],
        check: { options: [r`$100$ mol ; $96$ g/mol`, r`$0{,}1$ mol ; $96$ g/mol`, r`$100$ mol ; $98$ g/mol`, r`$10$ mol ; $48$ g/mol`], correct: 0 },
      },
    ],
  },

  [`${AC5}_p3`]: {
    id: `${AC5}_p3_devoir`,
    statement: r`Dans les conditions normales, le volume molaire des gaz vaut $V_m=22{,}4$ L/mol. Masses molaires : CH₄ : $16$ g/mol ; NH₃ : $17$ g/mol. Densité d’un gaz par rapport à l’air : $d=\dfrac{M}{29}$.`,
    questions: [
      {
        ask: r`Quelle quantité de matière contiennent $2\,240$ cm³ de diazote ?`,
        steps: [r`$2\,240$ cm³ $=2{,}24$ L.`, r`$n=\dfrac{V}{V_m}=\dfrac{2{,}24}{22{,}4}=0{,}10$ mol.`],
        check: { options: [r`$0{,}10$ mol`, r`$100$ mol`, r`$1{,}0$ mol`, r`$0{,}010$ mol`], correct: 0 },
      },
      {
        ask: r`Quel volume occupent $0{,}25$ mol de méthane ?`,
        steps: [r`$V=n\times V_m=0{,}25\times 22{,}4$.`, r`$V=5{,}6$ L.`],
        check: { options: [r`$5{,}6$ L`, r`$89{,}6$ L`, r`$0{,}011$ L`, r`$22{,}4$ L`], correct: 0 },
      },
      {
        ask: r`Calcule la densité du méthane par rapport à l’air. S’accumule-t-il en haut ou en bas d’une pièce ?`,
        steps: [r`$d=\dfrac{16}{29}\approx 0{,}55$.`, r`$d<1$ : le méthane est plus léger que l’air, il monte vers le plafond.`],
        check: { options: [r`$0{,}55$ ; en haut`, r`$0{,}55$ ; en bas`, r`$1{,}8$ ; en bas`, r`$1{,}8$ ; en haut`], correct: 0 },
      },
      {
        ask: r`Deux flacons identiques contiennent l’un de l’ammoniac, l’autre du méthane, à la même température et à la même pression. Que peut-on dire du nombre de molécules ?`,
        steps: [r`Loi d’Avogadro-Ampère : des volumes égaux de gaz, dans les mêmes conditions, contiennent le même nombre de molécules.`, r`Les deux flacons contiennent le même nombre de molécules (même si leurs masses sont différentes).`],
        check: { options: ['Le même nombre de molécules', 'Plus de molécules d’ammoniac', 'Plus de molécules de méthane', 'On ne peut rien dire'], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 2nde A — Chimie, leçon 6 : Équation-bilan d'une réaction chimique
  // ===========================================================================
  [`${AC6}_p1`]: {
    id: `${AC6}_p1_devoir`,
    statement: r`On étudie trois réactions. 1) Le sodium Na brûle dans le dichlore Cl₂ en donnant du chlorure de sodium NaCl. 2) Le méthane CH₄ brûle dans le dioxygène en donnant du dioxyde de carbone et de l’eau. 3) Le dihydrogène réagit avec le dioxygène pour donner de l’eau.`,
    questions: [
      {
        ask: r`Équilibre l’équation de la réaction 1.`,
        steps: [r`Cl₂ apporte $2$ atomes Cl : il faut $2$ NaCl, donc $2$ Na.`, r`2 Na + Cl₂ → 2 NaCl.`],
        check: { options: ['2 Na + Cl₂ → 2 NaCl', 'Na + Cl₂ → NaCl₂', 'Na + Cl → NaCl', '2 Na + 2 Cl₂ → 2 NaCl'], correct: 0 },
      },
      {
        ask: r`Équilibre l’équation de la combustion du méthane.`,
        steps: [r`$4$ atomes H → $2$ H₂O ; $1$ atome C → $1$ CO₂.`, r`À droite : $2+2=4$ atomes O, donc $2$ O₂ : CH₄ + 2 O₂ → CO₂ + 2 H₂O.`],
        check: { options: ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'CH₄ + O₂ → CO₂ + H₂O', 'CH₄ + 3 O₂ → CO₂ + 2 H₂O', '2 CH₄ + O₂ → CO₂ + 4 H₂O'], correct: 0 },
      },
      {
        ask: r`On brûle $0{,}6$ mol de méthane. Quelles quantités de dioxygène consommé et d’eau formée ?`,
        steps: [r`Proportions $1$ CH₄ pour $2$ O₂ et $2$ H₂O.`, r`$n(\text{O}_2)=2\times 0{,}6=1{,}2$ mol ; $n(\text{H}_2\text{O})=1{,}2$ mol.`],
        check: { options: [r`$1{,}2$ mol et $1{,}2$ mol`, r`$0{,}6$ mol et $0{,}6$ mol`, r`$0{,}3$ mol et $1{,}2$ mol`, r`$1{,}2$ mol et $0{,}6$ mol`], correct: 0 },
      },
      {
        ask: r`Pour la réaction 3 (2 H₂ + O₂ → 2 H₂O), quelle quantité de dioxygène faut-il pour $3$ mol de dihydrogène ?`,
        steps: [r`Il faut $1$ O₂ pour $2$ H₂ : $n(\text{O}_2)=\dfrac{3}{2}$.`, r`$n(\text{O}_2)=1{,}5$ mol.`],
        check: { options: [r`$1{,}5$ mol`, r`$6$ mol`, r`$3$ mol`, r`$0{,}67$ mol`], correct: 0 },
      },
    ],
  },

  [`${AC6}_p2`]: {
    id: `${AC6}_p2_devoir`,
    statement: r`Masses molaires (g/mol) : H $=1$ ; O $=16$. 1) On chauffe un mélange de $5{,}6$ g de fer et $3{,}2$ g de soufre : tout réagit et donne du sulfure de fer FeS. 2) On fait réagir $0{,}20$ mol de dioxygène avec du dihydrogène : 2 H₂ + O₂ → 2 H₂O. 3) On brûle $10$ L de monoxyde de carbone : 2 CO + O₂ → 2 CO₂ (volumes mesurés dans les mêmes conditions).`,
    questions: [
      {
        ask: r`Quelle masse de sulfure de fer obtient-on ?`,
        steps: [r`Loi de Lavoisier : masse des réactifs consommés = masse des produits formés.`, r`$m(\text{FeS})=5{,}6+3{,}2=8{,}8$ g.`],
        check: { options: [r`$8{,}8$ g`, r`$2{,}4$ g`, r`$17{,}9$ g`, r`$5{,}6$ g`], correct: 0 },
      },
      {
        ask: r`Dans la réaction 2, calcule la masse d’eau formée et vérifie la loi de Lavoisier.`,
        steps: [r`$n(\text{H}_2)=0{,}40$ mol → $0{,}80$ g ; $m(\text{O}_2)=0{,}20\times 32=6{,}4$ g ; total $7{,}2$ g.`, r`$n(\text{H}_2\text{O})=0{,}40$ mol → $0{,}40\times 18=7{,}2$ g : les masses sont égales.`],
        check: { options: [r`$7{,}2$ g`, r`$3{,}6$ g`, r`$6{,}4$ g`, r`$14{,}4$ g`], correct: 0 },
      },
      {
        ask: r`Dans la réaction 3, quel volume de dioxygène faut-il ?`,
        steps: [r`Pour les gaz, les volumes sont proportionnels aux coefficients : $1$ O₂ pour $2$ CO.`, r`$V(\text{O}_2)=\dfrac{10}{2}=5$ L.`],
        check: { options: [r`$5$ L`, r`$10$ L`, r`$20$ L`, r`$2$ L`], correct: 0 },
      },
      {
        ask: r`Quel volume de CO₂ obtient-on ? Le volume total de gaz se conserve-t-il ?`,
        steps: [r`$2$ CO donnent $2$ CO₂ : $V(\text{CO}_2)=10$ L.`, r`Réactifs : $10+5=15$ L ; produit : $10$ L. Le volume ne se conserve pas (seule la masse se conserve).`],
        check: { options: [r`$10$ L ; non`, r`$15$ L ; oui`, r`$5$ L ; non`, r`$10$ L ; oui`], correct: 0 },
      },
    ],
  },

  [`${AC6}_p3`]: {
    id: `${AC6}_p3_devoir`,
    statement: r`Pour souder un rail, on fait réagir $32$ g d’oxyde de fer Fe₂O₃ avec $8{,}1$ g de poudre d’aluminium : Fe₂O₃ + 2 Al → 2 Fe + Al₂O₃. Masses molaires (g/mol) : Fe $=56$ ; O $=16$ ; Al $=27$.`,
    questions: [
      {
        ask: r`Calcule les quantités de matière initiales des deux réactifs.`,
        steps: [r`$M(\text{Fe}_2\text{O}_3)=2\times 56+3\times 16=160$ g/mol : $n=\dfrac{32}{160}=0{,}20$ mol.`, r`$n(\text{Al})=\dfrac{8{,}1}{27}=0{,}30$ mol.`],
        check: { options: [r`$0{,}20$ mol et $0{,}30$ mol`, r`$0{,}40$ mol et $0{,}30$ mol`, r`$0{,}20$ mol et $3{,}3$ mol`, r`$0{,}30$ mol et $0{,}20$ mol`], correct: 0 },
      },
      {
        ask: r`Quel est le réactif limitant ?`,
        steps: [r`On compare $\dfrac{n(\text{Fe}_2\text{O}_3)}{1}=0{,}20$ et $\dfrac{n(\text{Al})}{2}=0{,}15$.`, r`Le plus petit rapport désigne le limitant : l’aluminium.`],
        check: { options: ['L’aluminium', 'L’oxyde de fer', 'Aucun : mélange stœchiométrique', 'Le fer'], correct: 0 },
      },
      {
        ask: r`Quelle masse de fer peut-on obtenir au maximum ?`,
        steps: [r`$2$ Al donnent $2$ Fe : $n(\text{Fe})=n(\text{Al})=0{,}30$ mol.`, r`$m=0{,}30\times 56=16{,}8$ g.`],
        check: { options: [r`$16{,}8$ g`, r`$22{,}4$ g`, r`$8{,}4$ g`, r`$11{,}2$ g`], correct: 0 },
      },
      {
        ask: r`On ne récupère que $13{,}44$ g de fer. Calcule le rendement.`,
        steps: [r`$\eta=\dfrac{m_{\text{obtenue}}}{m_{\text{théorique}}}=\dfrac{13{,}44}{16{,}8}=0{,}80$.`, r`Rendement : $80$ %.`],
        check: { options: [r`$80$ %`, r`$125$ %`, r`$60$ %`, r`$84$ %`], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 2nde A — Chimie, leçon 7 : Les solutions aqueuses
  // ===========================================================================
  [`${AC7}_p1`]: {
    id: `${AC7}_p1_devoir`,
    statement: r`Dans trois béchers contenant de l’eau à $25$ °C, on dissout : du sucre (bécher 1), du nitrate d’ammonium NH₄NO₃ (bécher 2, la température descend à $18$ °C) et des pastilles d’hydroxyde de sodium NaOH (bécher 3, la température monte à $40$ °C). Dans un quatrième bécher, on dissout du chlorure de magnésium MgCl₂.`,
    questions: [
      {
        ask: r`Dans le bécher 1, quel est le solvant, quel est le soluté ? Comment s’appelle la solution ?`,
        steps: [r`Le solvant est le liquide majoritaire : l’eau. Le soluté est l’espèce dissoute : le sucre.`, r`Le solvant étant l’eau, c’est une solution aqueuse.`],
        check: { options: ['Eau ; sucre ; solution aqueuse', 'Sucre ; eau ; solution aqueuse', 'Eau ; sucre ; solution saturée', 'Sucre ; eau ; mélange hétérogène'], correct: 0 },
      },
      {
        ask: r`Comment qualifie-t-on la dissolution du bécher 2 ?`,
        steps: [r`La température baisse : la dissolution absorbe de la chaleur.`, r`Elle est endothermique.`],
        check: { options: ['Endothermique', 'Exothermique', 'Athermique', 'Explosive'], correct: 0 },
      },
      {
        ask: r`Comment qualifie-t-on la dissolution du bécher 3 ? Quelle précaution prendre ?`,
        steps: [r`La température monte : la dissolution libère de la chaleur, elle est exothermique.`, r`On ajoute les pastilles peu à peu, avec gants et lunettes : la soude est corrosive et la solution chauffe.`],
        check: { options: ['Exothermique ; gants, lunettes, ajout progressif', 'Endothermique ; aucune précaution', 'Exothermique ; chauffer le bécher', 'Athermique ; ajout rapide'], correct: 0 },
      },
      {
        ask: r`Écris l’équation de dissolution du chlorure de magnésium dans l’eau.`,
        steps: [r`Le cristal se disperse en ions Mg²⁺ et Cl⁻, avec $2$ Cl⁻ pour $1$ Mg²⁺ (électroneutralité).`, r`MgCl₂ → Mg²⁺ + 2 Cl⁻.`],
        check: { options: ['MgCl₂ → Mg²⁺ + 2 Cl⁻', 'MgCl₂ → Mg⁺ + Cl₂⁻', 'MgCl₂ → Mg²⁺ + Cl₂²⁻', 'MgCl₂ → Mg + Cl₂'], correct: 0 },
      },
    ],
  },

  [`${AC7}_p2`]: {
    id: `${AC7}_p2_devoir`,
    statement: r`1) On dissout $0{,}20$ mol de glucose C₆H₁₂O₆ ($M=180$ g/mol) dans de l’eau pour obtenir $250$ mL de solution. 2) On dispose d’une solution de chlorure de magnésium MgCl₂ de concentration $C=0{,}10$ mol/L. 3) La solubilité du chlorure de potassium KCl dans l’eau est $s=340$ g/L à $20$ °C.`,
    questions: [
      {
        ask: r`Calcule la concentration molaire de la solution de glucose.`,
        steps: [r`$V=250$ mL $=0{,}250$ L.`, r`$C=\dfrac{n}{V}=\dfrac{0{,}20}{0{,}250}=0{,}80$ mol/L.`],
        check: { options: [r`$0{,}80$ mol/L`, r`$0{,}05$ mol/L`, r`$8{,}0\times 10^{-4}$ mol/L`, r`$1{,}25$ mol/L`], correct: 0 },
      },
      {
        ask: r`Calcule la concentration massique de la solution de glucose.`,
        steps: [r`$C_m=C\times M=0{,}80\times 180$.`, r`$C_m=144$ g/L.`],
        check: { options: [r`$144$ g/L`, r`$36$ g/L`, r`$225$ g/L`, r`$0{,}0044$ g/L`], correct: 0 },
      },
      {
        ask: r`Donne les concentrations des ions dans la solution de MgCl₂ et vérifie l’électroneutralité.`,
        steps: [r`MgCl₂ → Mg²⁺ + 2 Cl⁻ : $[\text{Mg}^{2+}]=0{,}10$ mol/L et $[\text{Cl}^-]=0{,}20$ mol/L.`, r`$2\times[\text{Mg}^{2+}]=0{,}20=[\text{Cl}^-]$ : la solution est neutre.`],
        check: { options: [r`$0{,}10$ et $0{,}20$ mol/L`, r`$0{,}10$ et $0{,}10$ mol/L`, r`$0{,}20$ et $0{,}10$ mol/L`, r`$0{,}05$ et $0{,}10$ mol/L`], correct: 0 },
      },
      {
        ask: r`On met $80$ g de KCl dans $200$ mL d’eau à $20$ °C. Tout se dissout-il ?`,
        steps: [r`Masse maximale dissoute : $340\times 0{,}200=68$ g.`, r`$80>68$ : il reste $12$ g de solide au fond ; la solution est saturée.`],
        check: { options: [r`Non : il reste $12$ g, solution saturée`, r`Oui : tout se dissout`, r`Non : il reste $68$ g`, r`Oui : il reste de la place pour $12$ g`], correct: 0 },
      },
    ],
  },

  [`${AC7}_p3`]: {
    id: `${AC7}_p3_devoir`,
    statement: r`On réalise l’électrolyse d’une solution de chlorure de sodium avec des électrodes en graphite. On ajoute quelques gouttes de bleu de bromothymol (BBT) près de la cathode. Volume molaire : $V_m=22{,}4$ L/mol. Équation-bilan : 2 Cl⁻ + 2 H₂O → Cl₂ + H₂ + 2 OH⁻.`,
    questions: [
      {
        ask: r`Quel gaz se forme à l’anode ? Comment l’identifier ?`,
        steps: [r`À l’anode (borne $+$), les ions chlorure donnent du dichlore : 2 Cl⁻ → Cl₂ + 2 e⁻.`, r`Gaz jaune-vert, à l’odeur suffocante, qui décolore l’indigo.`],
        check: { options: ['Cl₂ ; il décolore l’indigo', 'H₂ ; il détone à la flamme', 'O₂ ; il rallume une bûchette', 'CO₂ ; il trouble l’eau de chaux'], correct: 0 },
      },
      {
        ask: r`Quel gaz se forme à la cathode ? Pourquoi le BBT devient-il bleu ?`,
        steps: [r`À la cathode (borne $-$), il se dégage du dihydrogène H₂ (« pop » à la flamme).`, r`Il se forme aussi des ions OH⁻ : la solution devient basique, le BBT bleuit.`],
        check: { options: ['H₂ ; formation d’ions OH⁻', 'Cl₂ ; formation d’ions H⁺', 'O₂ ; formation d’ions Na⁺', 'H₂ ; disparition des ions Cl⁻ seulement'], correct: 0 },
      },
      {
        ask: r`On recueille $2{,}24$ L de dichlore. Quel volume de dihydrogène se forme dans les mêmes conditions ?`,
        steps: [r`$n(\text{Cl}_2)=\dfrac{2{,}24}{22{,}4}=0{,}10$ mol ; d’après l’équation, $n(\text{H}_2)=n(\text{Cl}_2)=0{,}10$ mol.`, r`$V(\text{H}_2)=0{,}10\times 22{,}4=2{,}24$ L.`],
        check: { options: [r`$2{,}24$ L`, r`$4{,}48$ L`, r`$1{,}12$ L`, r`$22{,}4$ L`], correct: 0 },
      },
      {
        ask: r`On veut recouvrir une clé d’une fine couche de nickel par électrolyse. À quelle électrode place-t-on la clé ?`,
        steps: [r`Les ions métalliques Ni²⁺ gagnent des électrons et se déposent en métal à la cathode : Ni²⁺ + 2 e⁻ → Ni.`, r`La clé doit être la cathode (reliée à la borne $-$).`],
        check: { options: ['À la cathode (borne −)', 'À l’anode (borne +)', 'Indifféremment', 'Hors de la solution'], correct: 0 },
      },
    ],
  },

  // ===========================================================================
  // 2nde A — Chimie, leçon 8 : Tests d'identification des ions
  // ===========================================================================
  [`${AC8}_p1`]: {
    id: `${AC8}_p1_devoir`,
    statement: r`On dispose de quatre solutions : A est bleue, B est vert pâle, C et D sont incolores. On trempe un fil de platine propre dans C puis dans la flamme : elle devient jaune intense. Avec D, la flamme devient violette.`,
    questions: [
      {
        ask: r`Quel ion colore la solution A ?`,
        steps: [r`La couleur bleue est caractéristique de l’ion cuivre II.`, r`Ion Cu²⁺.`],
        check: { options: ['Cu²⁺', 'Fe²⁺', 'Fe³⁺', 'Na⁺'], correct: 0 },
      },
      {
        ask: r`Quel ion colore la solution B ?`,
        steps: [r`Le vert pâle est la couleur de l’ion fer II hydraté.`, r`Ion Fe²⁺.`],
        check: { options: ['Fe²⁺', 'Cu²⁺', 'Fe³⁺', 'K⁺'], correct: 0 },
      },
      {
        ask: r`Quels ions contiennent C et D ?`,
        steps: [r`Flamme jaune intense : ion sodium Na⁺.`, r`Flamme violette : ion potassium K⁺.`],
        check: { options: ['C : Na⁺ ; D : K⁺', 'C : K⁺ ; D : Na⁺', 'C : Ca²⁺ ; D : Cu²⁺', 'C : Na⁺ ; D : Ca²⁺'], correct: 0 },
      },
      {
        ask: r`Pourquoi a-t-on besoin du test à la flamme pour C et D ?`,
        steps: [r`Les ions Na⁺ et K⁺ sont incolores en solution : la couleur de la solution ne permet pas de les reconnaître.`, r`Seule la couleur de la flamme les distingue.`],
        check: { options: ['Ces ions sont incolores en solution', 'Ces ions sont bleus', 'Le test à la flamme est plus rapide pour tous les ions', 'Ces solutions sont acides'], correct: 0 },
      },
    ],
  },

  [`${AC8}_p2`]: {
    id: `${AC8}_p2_devoir`,
    statement: r`Trois flacons sans étiquette contiennent chacun un seul cation métallique. On ajoute quelques gouttes de soude (Na⁺ + OH⁻). Flacon 1 : précipité rouille. Flacon 2 : précipité bleu. Flacon 3 : précipité vert qui brunit à l’air. Un quatrième flacon contient peut-être des ions calcium.`,
    questions: [
      {
        ask: r`Quel ion contient le flacon 1 ? Écris l’équation de précipitation.`,
        steps: [r`Précipité rouille d’hydroxyde de fer III : ion Fe³⁺.`, r`Fe³⁺ + 3 OH⁻ → Fe(OH)₃.`],
        check: { options: ['Fe³⁺ ; Fe³⁺ + 3 OH⁻ → Fe(OH)₃', 'Fe²⁺ ; Fe²⁺ + 2 OH⁻ → Fe(OH)₂', 'Cu²⁺ ; Cu²⁺ + 2 OH⁻ → Cu(OH)₂', 'Fe³⁺ ; Fe³⁺ + OH⁻ → FeOH'], correct: 0 },
      },
      {
        ask: r`Quel ion contient le flacon 2 ?`,
        steps: [r`Précipité bleu d’hydroxyde de cuivre II Cu(OH)₂.`, r`Ion Cu²⁺.`],
        check: { options: ['Cu²⁺', 'Fe³⁺', 'Fe²⁺', 'Ca²⁺'], correct: 0 },
      },
      {
        ask: r`Quel ion contient le flacon 3 ? Pourquoi le précipité brunit-il ?`,
        steps: [r`Précipité vert d’hydroxyde de fer II Fe(OH)₂ : ion Fe²⁺.`, r`Le dioxygène de l’air oxyde peu à peu le fer II en fer III (couleur rouille).`],
        check: { options: ['Fe²⁺ ; oxydation par l’air', 'Fe³⁺ ; réduction par l’air', 'Cu²⁺ ; chauffage', 'Fe²⁺ ; dissolution du précipité'], correct: 0 },
      },
      {
        ask: r`Quel réactif permet de vérifier la présence d’ions Ca²⁺ dans le quatrième flacon ? Qu’observe-t-on ?`,
        steps: [r`On utilise l’oxalate d’ammonium (ions C₂O₄²⁻).`, r`Un précipité blanc d’oxalate de calcium CaC₂O₄ se forme.`],
        check: { options: ['Oxalate d’ammonium ; précipité blanc', 'Nitrate d’argent ; précipité blanc qui noircit', 'Soude ; précipité bleu', 'Chlorure de baryum ; aucun précipité'], correct: 0 },
      },
    ],
  },

  [`${AC8}_p3`]: {
    id: `${AC8}_p3_devoir`,
    statement: r`Solution S₁ : elle est bleue ; avec le nitrate d’argent, il se forme un précipité blanc qui noircit à la lumière. Solution S₂ : elle est incolore et donne une flamme violette ; quand on ajoute de l’acide chlorhydrique, une effervescence se produit et le gaz dégagé trouble l’eau de chaux.`,
    questions: [
      {
        ask: r`Quel anion met-on en évidence dans S₁ ? Écris l’équation de précipitation.`,
        steps: [r`Le précipité blanc qui noircit à la lumière est du chlorure d’argent : ion chlorure Cl⁻.`, r`Ag⁺ + Cl⁻ → AgCl.`],
        check: { options: ['Cl⁻ ; Ag⁺ + Cl⁻ → AgCl', 'SO₄²⁻ ; Ba²⁺ + SO₄²⁻ → BaSO₄', 'CO₃²⁻ ; Ag⁺ + CO₃²⁻ → AgCO₃', 'Cl⁻ ; Ag + Cl → AgCl₂'], correct: 0 },
      },
      {
        ask: r`Quel est le soluté de S₁ ?`,
        steps: [r`Couleur bleue : ions Cu²⁺ ; test au nitrate d’argent : ions Cl⁻.`, r`Électroneutralité : $1$ Cu²⁺ pour $2$ Cl⁻ : chlorure de cuivre II CuCl₂.`],
        check: { options: ['CuCl₂', 'CuSO₄', 'CuCl', 'NaCl'], correct: 0 },
      },
      {
        ask: r`Quel gaz se dégage avec S₂ ? Quel ion révèle-t-il ?`,
        steps: [r`Un gaz qui trouble l’eau de chaux est le dioxyde de carbone CO₂.`, r`L’effervescence avec un acide révèle l’ion carbonate CO₃²⁻.`],
        check: { options: ['CO₂ ; ion carbonate CO₃²⁻', 'H₂ ; ion hydroxyde OH⁻', 'Cl₂ ; ion chlorure Cl⁻', 'O₂ ; ion sulfate SO₄²⁻'], correct: 0 },
      },
      {
        ask: r`Quel est le soluté de S₂ ?`,
        steps: [r`Flamme violette : ions K⁺ ; effervescence : ions CO₃²⁻.`, r`$2$ K⁺ pour $1$ CO₃²⁻ : carbonate de potassium K₂CO₃.`],
        check: { options: ['K₂CO₃', 'KCO₃', 'Na₂CO₃', 'K₂SO₄'], correct: 0 },
      },
    ],
  },
};
