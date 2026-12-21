/**
 * Photo d'un élève dans la ligue, avec le cadre qu'il porte (fondateur 2026-12-21 : « la flamme… les cadres,
 * j'espère qu'on voit ça dans la ligue »). Vu par tous les élèves du groupe.
 * Le cadre déborde autour de la photo sans agrandir la ligne (marges négatives) ; `isolate` garde ses calques
 * sous le bouton invisible de la ligne, pour que toucher la photo ouvre toujours la fiche de l'élève.
 */
import React from 'react';
import { ProfilePhoto } from '../../features/profile/ProfilePhoto';
import { AvatarFrameWrapper, framePad } from './AvatarFrameWrapper';
import { isFrameId } from './eventConfig';

export const LeagueAvatar: React.FC<{ name: string; src?: string; frame?: string | null; size?: number }> = ({ name, src, frame, size = 40 }) => {
  if (!isFrameId(frame)) return <ProfilePhoto name={name} src={src} size={size} />;
  const pad = framePad(size);
  return (
    <span className="isolate inline-flex shrink-0" style={{ margin: -pad }}>
      <AvatarFrameWrapper frameId={frame} size={size}>
        <ProfilePhoto name={name} src={src} size={size} />
      </AvatarFrameWrapper>
    </span>
  );
};
