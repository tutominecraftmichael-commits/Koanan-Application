/** Toutes les explications animées (le script de voix les parcourt ; les mini-leçons les retrouvent par id). */
import type { ExplainerDef } from '../types';
import { ohmLawExplainer } from './ohmLaw';
import { diodesExplainer } from './diodes';
import { relativeMotionExplainer } from './relativeMotion';
import { referenceFramesExplainer } from './referenceFrames';
import { positionVectorExplainer } from './positionVector';
import { timeAndPathExplainer } from './timeAndPath';
import { averageSpeedExplainer } from './averageSpeed';
import { speedUnitsExplainer } from './speedUnits';
import { chronophotographyExplainer } from './chronophotography';
import { instantSpeedExplainer } from './instantSpeed';
import { velocityVectorExplainer } from './velocityVector';
import { uniformMotionExplainer } from './uniformMotion';
import { variedMotionExplainer } from './variedMotion';
import { circularMotionExplainer } from './circularMotion';
import { forceSpringExplainer } from './forceSpring';
import { buoyancyExplainer } from './buoyancy';
import { twoForcesExplainer } from './twoForces';
import { projectileExplainer } from './projectile';
import { chargedParticleExplainer } from './chargedParticle';
import { oscillatorExplainer } from './oscillator';
import { laplaceExplainer } from './laplace';
import { inductionExplainer } from './induction';
import { selfInductionExplainer } from './selfInduction';
import { resonanceExplainer } from './resonance';
import { youngExplainer } from './young';
import { photoelectricExplainer } from './photoelectric';
import { decayExplainer } from './decay';
import { dosagePhExplainer } from './dosagePh';
import { lensExplainer } from './lens';
import { refractionExplainer } from './refraction';
import { energyExplainer } from './energy';
import { capacitorExplainer } from './capacitor';
import { daniellExplainer } from './daniell';
import { electrolysisExplainer } from './electrolysis';
import { mitosisExplainer } from './mitosis';
import { osmosisExplainer } from './osmosis';
import { seismicExplainer } from './seismic';
import { oceanFloorExplainer } from './oceanFloor';
import { translationExplainer } from './translation';
import { meiosisExplainer } from './meiosis';
import { actionPotentialExplainer } from './actionPotential';
import { synapseExplainer } from './synapse';
import { contractionExplainer } from './contraction';
import { junctionExplainer } from './junction';
import { flipFlopsExplainer } from './flipFlops';
import { bodeExplainer } from './bode';
import { carnotExplainer } from './carnot';
import { encapsulationExplainer } from './encapsulation';
import { marketExplainer } from './market';
import { searchSortExplainer } from './searchSort';
import { gradientExplainer } from './gradient';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const EXPLAINERS: ExplainerDef<any>[] = [
  ohmLawExplainer,
  diodesExplainer,
  relativeMotionExplainer,
  referenceFramesExplainer,
  positionVectorExplainer,
  timeAndPathExplainer,
  averageSpeedExplainer,
  speedUnitsExplainer,
  chronophotographyExplainer,
  instantSpeedExplainer,
  velocityVectorExplainer,
  uniformMotionExplainer,
  variedMotionExplainer,
  circularMotionExplainer,
  forceSpringExplainer,
  buoyancyExplainer,
  twoForcesExplainer,
  projectileExplainer,
  chargedParticleExplainer,
  oscillatorExplainer,
  laplaceExplainer,
  inductionExplainer,
  selfInductionExplainer,
  resonanceExplainer,
  youngExplainer,
  photoelectricExplainer,
  decayExplainer,
  dosagePhExplainer,
  lensExplainer,
  refractionExplainer,
  energyExplainer,
  capacitorExplainer,
  daniellExplainer,
  electrolysisExplainer,
  mitosisExplainer,
  osmosisExplainer,
  seismicExplainer,
  oceanFloorExplainer,
  translationExplainer,
  meiosisExplainer,
  actionPotentialExplainer,
  synapseExplainer,
  contractionExplainer,
  junctionExplainer,
  flipFlopsExplainer,
  bodeExplainer,
  carnotExplainer,
  encapsulationExplainer,
  marketExplainer,
  searchSortExplainer,
  gradientExplainer,
];
