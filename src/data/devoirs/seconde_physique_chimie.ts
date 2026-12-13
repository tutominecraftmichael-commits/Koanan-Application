/**
 * « Exercices type devoir » des mini-leçons de physique-chimie de 2nde (fondateur, 2026-12-13).
 * Une entrée par mini-leçon : { id de la mini-leçon → exercice }. Chargé avec le paquet seconde_physique_chimie.
 * Règles : données NOUVELLES (jamais celles de la fiche), énoncé autonome, chaque résultat recalculé,
 * puis `npm run check:cours`.
 */
import type { DevoirExercise } from '../../lib/curriculum/types';

const C1 = 'seconde_c_chimie_ch1';
const P1 = 'seconde_c_physique_ch1';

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
};
