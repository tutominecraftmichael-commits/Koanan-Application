import React from 'react';
import { WaitlistModal } from './WaitlistModal';
import type { PlanTier } from '../../types';

export interface ProFeatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  featureTitle?: string;
  featureDescription?: string;
  requiredTier?: PlanTier;
  userEmail?: string;
  userId?: string;
  /** Ouvre la page des formules */
  onViewPricing?: () => void;
  onUpgradeToPro?: () => void;
}

/** « Cette option fait partie de KONAN Pro / Plus » : même petite fenêtre partout, avec le vrai prix (2026-12-28). */
export const ProFeatureModal: React.FC<ProFeatureModalProps> = ({
  isOpen, onClose, featureTitle = 'Une option de KONAN Pro', featureDescription, requiredTier = 'pro', onViewPricing, onUpgradeToPro,
}) => (
  <WaitlistModal
    isOpen={isOpen}
    onClose={onClose}
    featureTitle={featureTitle}
    featureDescription={featureDescription}
    requiredTier={requiredTier}
    onSeePlans={onViewPricing || onUpgradeToPro}
  />
);
