/**
 * « Exercices type devoir » des mini-leçons de physique-chimie de 2nde (fondateur, 2026-12-13).
 * Une entrée par mini-leçon : { id de la mini-leçon → exercice }. Chargé avec le paquet seconde_physique_chimie.
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';

const C1 = 'seconde_c_chimie_ch1';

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
};
