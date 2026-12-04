import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2, Pause, RotateCcw, Volume2 } from 'lucide-react';
import type { OralStorySceneKey, OralStorySpec } from '../../lib/curriculum/types';
import { KonanMascot } from '../../components/common/KonanMascot';
import { soundFX } from '../../lib/audioEffects';
import { speakTutor } from '../../services/tutorApi';

interface OralStoryCardProps {
  story: OralStorySpec;
}

/** Illustration vectorielle précise avec personnages complets (visage, bras, jambes, pieds) et animés. */
function StorySceneSvg({ sceneKey }: { sceneKey: OralStorySceneKey }) {
  if (sceneKey === 'village_chief') {
    return (
      <svg
        viewBox="0 0 560 280"
        className="w-full h-full konan-scene-enter"
        role="img"
        aria-label="Chef traditionnel parlant aux notables devant le village sous l'arbre à palabres"
      >
        <defs>
          <linearGradient id="osc-sky-savannah" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.88" />
            <stop offset="52%" stopColor="#F59E0B" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FEF3C7" />
          </linearGradient>
          <linearGradient id="osc-ground-savannah" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
        </defs>

        {/* Ciel, soleil, nuages lents et collines */}
        <rect width="560" height="280" fill="url(#osc-sky-savannah)" />
        <circle cx="468" cy="60" r="26" fill="#FDE047" opacity="0.92" />
        <g className="konan-drift" opacity="0.72">
          <ellipse cx="115" cy="48" rx="36" ry="10" fill="#FFFFFF" />
          <ellipse cx="142" cy="45" rx="22" ry="8" fill="#FFFFFF" />
          <ellipse cx="320" cy="40" rx="34" ry="9" fill="#FFFFFF" />
        </g>
        <path d="M0 198 Q145 162 290 190 T560 182 L560 218 L0 218 Z" fill="#B45309" opacity="0.42" />

        {/* Sol ocre détaillé */}
        <rect y="205" width="560" height="75" fill="url(#osc-ground-savannah)" />
        <path d="M0 205 L560 205" stroke="#78350F" strokeWidth="2" opacity="0.5" />

        {/* Case traditionnelle gauche (murs en banco + toit de chaume + porte voûtée) */}
        <g transform="translate(26, 134)">
          <rect x="8" y="34" width="66" height="42" rx="3" fill="#E7C28D" stroke="#78350F" strokeWidth="1.5" />
          <path d="M0 36 L41 2 L82 36 Z" fill="#78350F" stroke="#451A03" strokeWidth="1.5" />
          <path d="M12 28 L70 28" stroke="#92400E" strokeWidth="1.5" />
          <path d="M31 76 L31 50 Q41 42 51 50 L51 76 Z" fill="#451A03" />
          <circle cx="62" cy="48" r="5" fill="#451A03" />
        </g>

        {/* Grand arbre à palabres au second plan */}
        <g>
          <path d="M266 208 L264 114 L278 114 L280 208 Z" fill="#5C341F" stroke="#3F2312" strokeWidth="1.5" />
          <path d="M270 134 L235 104" stroke="#5C341F" strokeWidth="7" strokeLinecap="round" />
          <path d="M274 130 L312 102" stroke="#5C341F" strokeWidth="7" strokeLinecap="round" />
          <g className="konan-sway" style={{ transformOrigin: '272px 115px' }}>
            <ellipse cx="272" cy="84" rx="84" ry="34" fill="#15803D" />
            <ellipse cx="224" cy="92" rx="44" ry="24" fill="#166534" />
            <ellipse cx="320" cy="92" rx="44" ry="24" fill="#166534" />
            <ellipse cx="272" cy="68" rx="52" ry="24" fill="#16A34A" opacity="0.85" />
          </g>
        </g>

        {/* Case traditionnelle droite */}
        <g transform="translate(460, 142)">
          <rect x="6" y="30" width="58" height="36" rx="3" fill="#DDB278" stroke="#78350F" strokeWidth="1.5" />
          <path d="M0 32 L35 2 L70 32 Z" fill="#713F12" stroke="#451A03" strokeWidth="1.5" />
          <path d="M27 66 L27 44 Q35 37 43 44 L43 66 Z" fill="#451A03" />
        </g>

        {/* PERSONNAGE 1 : Chef traditionnel (gauche-centre, tourné vers la droite, bras articulé avec bâton) */}
        <g transform="translate(178, 128)" className="konan-walk-bob">
          {/* Ombre au sol */}
          <ellipse cx="22" cy="126" rx="22" ry="5" fill="#451A03" opacity="0.35" />
          {/* Jambes et sandales */}
          <rect x="11" y="96" width="8" height="24" rx="3" fill="#3F2312" />
          <rect x="25" y="96" width="8" height="24" rx="3" fill="#3F2312" />
          <ellipse cx="16" cy="122" rx="7" ry="3.5" fill="#F59E0B" stroke="#451A03" strokeWidth="1.2" />
          <ellipse cx="30" cy="122" rx="7" ry="3.5" fill="#F59E0B" stroke="#451A03" strokeWidth="1.2" />

          {/* Bras arrière */}
          <path d="M10 46 L3 70 L9 78" fill="none" stroke="#5C341F" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="80" r="4" fill="#5C341F" />

          {/* Grand boubou doré brodé */}
          <path d="M6 42 Q22 36 38 42 L44 98 Q22 103 0 98 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.6" />
          <path d="M18 42 L26 42 L24 72 L20 72 Z" fill="#FEF08A" opacity="0.9" />

          {/* Cou + Tête + Coiffe royale + Visage clair */}
          <rect x="18" y="31" width="8" height="10" rx="3" fill="#5C341F" />
          <g className="konan-head-nod">
            <circle cx="22" cy="20" r="12.5" fill="#5C341F" stroke="#3F2312" strokeWidth="1.2" />
            {/* Coiffe / couronne traditionnelle */}
            <path d="M10 15 Q22 4 34 15 L31 9 L26 11 L22 5 L18 11 L13 9 Z" fill="#FDE047" stroke="#92400E" strokeWidth="1.2" />
            {/* Yeux & sourire tournés à droite */}
            <circle cx="24" cy="19" r="1.6" fill="#FFFFFF" />
            <circle cx="24.5" cy="19" r="0.9" fill="#0F172A" />
            <circle cx="30" cy="19" r="1.6" fill="#FFFFFF" />
            <circle cx="30.5" cy="19" r="0.9" fill="#0F172A" />
            <path d="M24 25 Q27.5 27.5 31 24.5" fill="none" stroke="#FEF3C7" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* Bras avant animé tenant le bâton de commandement */}
          <g className="konan-arm-gesture" style={{ transformOrigin: '34px 48px' }}>
            <path d="M34 48 L50 58 L58 50" fill="none" stroke="#5C341F" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="59" cy="49" r="4" fill="#5C341F" />
            {/* Bâton sculpté */}
            <line x1="60" y1="24" x2="60" y2="122" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="60" cy="22" r="5" fill="#FDE047" stroke="#92400E" strokeWidth="1.2" />
          </g>
        </g>

        {/* PERSONNAGE 2 : Notable en tunique bleue (tourné vers la gauche, écoute & hoche la tête) */}
        <g transform="translate(328, 134)">
          <ellipse cx="20" cy="120" rx="19" ry="4.5" fill="#451A03" opacity="0.32" />
          {/* Jambes et pieds */}
          <rect x="9" y="88" width="8" height="26" rx="3" fill="#1E293B" />
          <rect x="23" y="88" width="8" height="26" rx="3" fill="#1E293B" />
          <ellipse cx="12" cy="116" rx="7" ry="3.5" fill="#78350F" />
          <ellipse cx="26" cy="116" rx="7" ry="3.5" fill="#78350F" />

          {/* Tunique bleue */}
          <path d="M6 40 Q20 35 34 40 L38 92 Q20 96 2 92 Z" fill="#0284C7" stroke="#0C4A6E" strokeWidth="1.5" />
          <rect x="16" y="30" width="8" height="9" rx="3" fill="#5C341F" />

          {/* Tête qui hoche doucement */}
          <g className="konan-head-nod">
            <circle cx="20" cy="20" r="11.5" fill="#5C341F" stroke="#3F2312" strokeWidth="1.2" />
            <path d="M10 15 Q20 7 30 15 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.1" />
            <circle cx="13" cy="19" r="1.5" fill="#FFFFFF" />
            <circle cx="12.5" cy="19" r="0.8" fill="#0F172A" />
            <circle cx="19" cy="19" r="1.5" fill="#FFFFFF" />
            <circle cx="18.5" cy="19" r="0.8" fill="#0F172A" />
            <path d="M12 24.5 Q15.5 26.5 19 24.5" fill="none" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* Bras avant levé en geste d'écoute / dialogue */}
          <g className="konan-arm-receive" style={{ transformOrigin: '8px 46px' }}>
            <path d="M8 46 L-6 58 L-12 46" fill="none" stroke="#5C341F" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-12" cy="45" r="3.8" fill="#5C341F" />
          </g>
          {/* Bras arrière */}
          <path d="M33 46 L38 72" fill="none" stroke="#5C341F" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="38" cy="74" r="3.8" fill="#5C341F" />
        </g>

        {/* PERSONNAGE 3 : Villageoise / Notable en tunique verte (tournée vers la gauche) */}
        <g transform="translate(402, 136)">
          <ellipse cx="19" cy="118" rx="18" ry="4.5" fill="#451A03" opacity="0.3" />
          <rect x="9" y="88" width="7.5" height="24" rx="3" fill="#3F2312" />
          <rect x="22" y="88" width="7.5" height="24" rx="3" fill="#3F2312" />
          <ellipse cx="12" cy="114" rx="6.5" ry="3.2" fill="#92400E" />
          <ellipse cx="25" cy="114" rx="6.5" ry="3.2" fill="#92400E" />

          <path d="M6 39 Q19 34 32 39 L36 92 Q19 95 2 92 Z" fill="#10B981" stroke="#065F46" strokeWidth="1.5" />
          <rect x="15" y="29" width="7.5" height="9" rx="3" fill="#5C341F" />

          <g className="konan-head-nod" style={{ animationDelay: '0.6s' }}>
            <circle cx="19" cy="19" r="11" fill="#5C341F" stroke="#3F2312" strokeWidth="1.2" />
            <path d="M8 14 Q19 3 30 14 L29 19 Q19 14 9 19 Z" fill="#FDE047" stroke="#92400E" strokeWidth="1.1" />
            <circle cx="12.5" cy="18.5" r="1.4" fill="#FFFFFF" />
            <circle cx="12" cy="18.5" r="0.8" fill="#0F172A" />
            <circle cx="18" cy="18.5" r="1.4" fill="#FFFFFF" />
            <circle cx="17.5" cy="18.5" r="0.8" fill="#0F172A" />
            <path d="M12 23.5 Q15 25.5 18 23.5" fill="none" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />
          </g>

          <path d="M7 45 L1 68 L6 76" fill="none" stroke="#5C341F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="6" cy="77" r="3.5" fill="#5C341F" />
          <path d="M31 45 L36 69" fill="none" stroke="#5C341F" strokeWidth="6" strokeLinecap="round" />
          <circle cx="36" cy="71" r="3.5" fill="#5C341F" />
        </g>
      </svg>
    );
  }

  if (sceneKey === 'colonial_treaty') {
    return (
      <svg
        viewBox="0 0 560 280"
        className="w-full h-full konan-scene-enter"
        role="img"
        aria-label="Lord Frédéric Lugard présentant l'accord d'administration indirecte au chef traditionnel devant la carte de l'Afrique de l'Ouest"
      >
        <defs>
          <linearGradient id="osc-sky-treaty" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E3A5F" />
          </linearGradient>
        </defs>

        {/* Fond véranda coloniale & carte */}
        <rect width="560" height="280" fill="url(#osc-sky-treaty)" />
        <rect y="212" width="560" height="68" fill="#CBD5E1" />
        <line x1="0" y1="212" x2="560" y2="212" stroke="#94A3B8" strokeWidth="2" />

        {/* Colonnes de véranda */}
        <rect x="28" y="20" width="18" height="192" fill="#E2E8F0" />
        <rect x="514" y="20" width="18" height="192" fill="#E2E8F0" />
        <rect x="18" y="14" width="524" height="14" rx="2" fill="#F8FAFC" />

        {/* Drapeau sur mât animé */}
        <line x1="78" y1="42" x2="78" y2="212" stroke="#94A3B8" strokeWidth="3" />
        <g className="konan-flag-wave">
          <rect x="80" y="45" width="44" height="26" rx="2" fill="#1D4ED8" stroke="#E2E8F0" strokeWidth="1" />
          <line x1="80" y1="58" x2="124" y2="58" stroke="#EF4444" strokeWidth="4" />
          <line x1="102" y1="45" x2="102" y2="71" stroke="#EF4444" strokeWidth="4" />
        </g>

        {/* Carte Afrique de l'Ouest lisible sur chevalet central */}
        <g transform="translate(185, 40)">
          <line x1="40" y1="95" x2="26" y2="174" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <line x1="150" y1="95" x2="164" y2="174" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <rect width="190" height="104" rx="8" fill="#0B1322" stroke="#94A3B8" strokeWidth="2.2" />
          <path
            d="M22 30 Q68 20 116 26 Q155 30 172 48 Q178 72 156 84 Q114 78 78 84 Q38 84 22 62 Z"
            fill="#1E3A5F"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <path
            d="M68 72 Q102 54 146 50"
            fill="none"
            stroke="#F5C451"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="konan-route-draw"
          />
          <circle cx="68" cy="72" r="4.5" fill="#F5C451" />
          <text x="64" y="92" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="700">Gold Coast</text>
          <circle cx="146" cy="50" r="5" fill="#38BDF8" />
          <text x="134" y="38" textAnchor="middle" fill="#E0F2FE" fontSize="9.5" fontWeight="700">Nigeria (1900)</text>
        </g>

        {/* PERSONNAGE 1 : Lord Frédéric Lugard (à gauche, complet : casque colonial, veste kaki, pantalon, bottes, bras tendant l'accord) */}
        <g transform="translate(132, 114)" className="konan-walk-bob">
          <ellipse cx="22" cy="140" rx="22" ry="5" fill="#64748B" opacity="0.35" />
          {/* Jambes et bottes */}
          <rect x="10" y="94" width="9.5" height="32" rx="3" fill="#A18864" stroke="#574734" strokeWidth="1" />
          <rect x="24" y="94" width="9.5" height="32" rx="3" fill="#A18864" stroke="#574734" strokeWidth="1" />
          <path d="M8 122 L21 122 L23 136 L8 136 Z" fill="#451A03" />
          <path d="M23 122 L36 122 L38 136 L23 136 Z" fill="#451A03" />

          {/* Bras arrière sur la hanche */}
          <path d="M9 48 L2 68 L10 80" fill="none" stroke="#C5AE87" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="10" cy="81" r="4" fill="#F3C6A5" />

          {/* Veste kaki coloniale + ceinture */}
          <path d="M6 42 L38 42 L41 96 L3 96 Z" fill="#C5AE87" stroke="#6B5B40" strokeWidth="1.5" />
          <rect x="4" y="70" width="36" height="5" fill="#451A03" />
          <rect x="19" y="69" width="6" height="7" rx="1" fill="#FDE047" />

          {/* Cou + Tête + Casque colonial */}
          <rect x="18" y="32" width="8" height="10" rx="3" fill="#F3C6A5" />
          <g className="konan-head-nod">
            <circle cx="22" cy="21" r="12" fill="#F3C6A5" stroke="#B48A6A" strokeWidth="1" />
            <path d="M6 16 Q22 1 38 16 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.2" />
            <ellipse cx="22" cy="16" rx="18" ry="3.2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
            <circle cx="24" cy="20" r="1.5" fill="#0F172A" />
            <circle cx="30" cy="20" r="1.5" fill="#0F172A" />
            {/* Moustache */}
            <path d="M23 25 Q27 23 31 25" fill="none" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Bras avant animé tendant le traité */}
          <g className="konan-arm-gesture" style={{ transformOrigin: '34px 48px' }}>
            <path d="M34 48 L54 58 L70 54" fill="none" stroke="#C5AE87" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="71" cy="54" r="4" fill="#F3C6A5" />
            {/* Rouleau de parchemin */}
            <rect x="70" y="42" width="16" height="22" rx="3" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.3" />
            <circle cx="78" cy="54" r="3" fill="#DC2626" />
          </g>
        </g>

        {/* PERSONNAGE 2 : Émir / Chef local (à droite, complet : turban, grand boubou indigo, pantalon, sandales, bras qui reçoit l'accord) */}
        <g transform="translate(382, 114)">
          <ellipse cx="22" cy="140" rx="23" ry="5" fill="#64748B" opacity="0.35" />
          <rect x="10" y="96" width="9" height="28" rx="3" fill="#1E293B" />
          <rect x="25" y="96" width="9" height="28" rx="3" fill="#1E293B" />
          <ellipse cx="13" cy="134" rx="8" ry="3.5" fill="#B45309" />
          <ellipse cx="28" cy="134" rx="8" ry="3.5" fill="#B45309" />

          {/* Bras arrière */}
          <path d="M36 48 L43 74" fill="none" stroke="#5C341F" strokeWidth="7" strokeLinecap="round" />
          <circle cx="43" cy="76" r="4" fill="#5C341F" />

          {/* Grand boubou indigo et dorures */}
          <path d="M4 42 Q22 36 40 42 L46 102 Q22 108 -2 102 Z" fill="#1E3A8A" stroke="#172554" strokeWidth="1.5" />
          <path d="M18 42 L26 42 L24 78 L20 78 Z" fill="#F5C451" />

          {/* Cou + Tête + Turban */}
          <rect x="18" y="32" width="8" height="10" rx="3" fill="#5C341F" />
          <g className="konan-head-nod" style={{ animationDelay: '0.4s' }}>
            <circle cx="22" cy="21" r="12" fill="#5C341F" stroke="#3F2312" strokeWidth="1.2" />
            <path d="M8 16 Q22 2 36 16 Q22 12 8 16 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
            <circle cx="22" cy="10" r="3" fill="#F5C451" />
            <circle cx="15" cy="20" r="1.5" fill="#FFFFFF" />
            <circle cx="14.5" cy="20" r="0.8" fill="#0F172A" />
            <circle cx="21" cy="20" r="1.5" fill="#FFFFFF" />
            <circle cx="20.5" cy="20" r="0.8" fill="#0F172A" />
            <path d="M14 25.5 Q18 28 22 25.5" fill="none" stroke="#FDE68A" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* Bras avant tendant la main vers le traité */}
          <g className="konan-arm-receive" style={{ transformOrigin: '8px 48px' }}>
            <path d="M8 48 L-10 60 L-26 56" fill="none" stroke="#5C341F" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-27" cy="56" r="4" fill="#5C341F" />
          </g>
        </g>

        {/* Cartouche net */}
        <g transform="translate(20, 224)">
          <rect width="166" height="42" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
          <text x="12" y="18" fill="#F8FAFC" fontSize="12" fontWeight="800">Lord Frédéric Lugard</text>
          <text x="12" y="34" fill="#BAE6FD" fontSize="12">Administration indirecte</text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 560 280"
      className="w-full h-full konan-scene-enter"
      role="img"
      aria-label="Conseil d'association : administrateur britannique, chef local et habitant devant registre d'impôts et balance de justice"
    >
      <defs>
        <linearGradient id="osc-hall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>

      {/* Salle de conseil lumineuse avec grande fenêtre ouverte sur les palmiers */}
      <rect width="560" height="280" fill="url(#osc-hall)" />
      <path d="M210 170 L210 42 Q280 12 350 42 L350 170 Z" fill="#BAE6FD" stroke="#64748B" strokeWidth="3" />
      <g className="konan-sway" style={{ transformOrigin: '280px 168px' }}>
        <path d="M280 168 L280 102" stroke="#78350F" strokeWidth="5" />
        <path d="M280 102 Q256 90 242 106" stroke="#15803D" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M280 102 Q304 90 318 106" stroke="#15803D" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>

      {/* Sol de la salle */}
      <rect y="206" width="560" height="74" fill="#E2E8F0" />
      <line x1="0" y1="206" x2="560" y2="206" stroke="#94A3B8" strokeWidth="2" />

      {/* PERSONNAGE 1 : Administrateur britannique (à gauche, complet, montre le registre) */}
      <g transform="translate(88, 108)">
        <ellipse cx="22" cy="142" rx="20" ry="4.5" fill="#64748B" opacity="0.35" />
        <rect x="10" y="92" width="9" height="36" rx="3" fill="#B89F6D" />
        <rect x="24" y="92" width="9" height="36" rx="3" fill="#B89F6D" />
        <ellipse cx="14" cy="134" rx="7.5" ry="3.5" fill="#451A03" />
        <ellipse cx="29" cy="134" rx="7.5" ry="3.5" fill="#451A03" />

        <path d="M9 46 L3 72" fill="none" stroke="#C5AE87" strokeWidth="7" strokeLinecap="round" />
        <circle cx="3" cy="74" r="3.8" fill="#F3C6A5" />

        <path d="M6 40 L38 40 L40 94 L4 94 Z" fill="#C5AE87" stroke="#6B5B40" strokeWidth="1.4" />
        <rect x="18" y="30" width="8" height="10" rx="3" fill="#F3C6A5" />
        <circle cx="22" cy="20" r="11.5" fill="#F3C6A5" />
        <path d="M11 16 Q22 6 33 16 Z" fill="#78350F" />
        <circle cx="24" cy="19.5" r="1.4" fill="#0F172A" />
        <circle cx="29.5" cy="19.5" r="1.4" fill="#0F172A" />
        <path d="M24 24.5 Q27 26.5 30 24.5" fill="none" stroke="#78350F" strokeWidth="1.4" strokeLinecap="round" />

        {/* Bras droit animé posant la main sur le registre */}
        <g className="konan-arm-gesture" style={{ transformOrigin: '34px 46px' }}>
          <path d="M34 46 L54 58 L74 54" fill="none" stroke="#C5AE87" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="75" cy="54" r="4" fill="#F3C6A5" />
        </g>
      </g>

      {/* PERSONNAGE 2 : Chef traditionnel (à droite, complet, bras geste vers la balance de justice) */}
      <g transform="translate(426, 108)">
        <ellipse cx="22" cy="142" rx="20" ry="4.5" fill="#64748B" opacity="0.35" />
        <rect x="10" y="92" width="9" height="36" rx="3" fill="#1E293B" />
        <rect x="24" y="92" width="9" height="36" rx="3" fill="#1E293B" />
        <ellipse cx="14" cy="134" rx="7.5" ry="3.5" fill="#92400E" />
        <ellipse cx="29" cy="134" rx="7.5" ry="3.5" fill="#92400E" />

        <path d="M36 46 L42 74" fill="none" stroke="#5C341F" strokeWidth="7" strokeLinecap="round" />
        <circle cx="42" cy="76" r="3.8" fill="#5C341F" />

        <path d="M4 40 Q22 34 40 40 L44 96 Q22 102 0 96 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
        <rect x="18" y="30" width="8" height="10" rx="3" fill="#5C341F" />
        <g className="konan-head-nod">
          <circle cx="22" cy="20" r="11.5" fill="#5C341F" />
          <path d="M10 15 Q22 5 34 15 Z" fill="#FDE047" stroke="#92400E" strokeWidth="1.1" />
          <circle cx="15" cy="19.5" r="1.5" fill="#FFFFFF" />
          <circle cx="14.5" cy="19.5" r="0.8" fill="#0F172A" />
          <circle cx="21" cy="19.5" r="1.5" fill="#FFFFFF" />
          <circle cx="20.5" cy="19.5" r="0.8" fill="#0F172A" />
          <path d="M14.5 24.5 Q18 26.5 21 24.5" fill="none" stroke="#FEF3C7" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        <g className="konan-arm-receive" style={{ transformOrigin: '8px 46px' }}>
          <path d="M8 46 L-12 58 L-30 52" fill="none" stroke="#5C341F" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-31" cy="52" r="4" fill="#5C341F" />
        </g>
      </g>

      {/* TABLE DE CONSEIL AU CENTRE (registre d'impôts + balance de justice) */}
      <g transform="translate(162, 160)">
        <rect x="0" y="16" width="236" height="14" rx="4" fill="#92400E" stroke="#451A03" strokeWidth="1.5" />
        <rect x="20" y="30" width="12" height="58" fill="#78350F" />
        <rect x="204" y="30" width="12" height="58" fill="#78350F" />

        {/* Registre ouvert "Impôts" */}
        <rect x="34" y="6" width="44" height="11" rx="2" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.2" />
        <line x1="56" y1="6" x2="56" y2="17" stroke="#92400E" strokeWidth="1.2" />
        <text x="56" y="4" textAnchor="middle" fill="#BAE6FD" fontSize="12" fontWeight="800">Impôts</text>

        {/* Balance de justice dorée */}
        <line x1="176" y1="-16" x2="176" y2="16" stroke="#F5C451" strokeWidth="2.5" />
        <rect x="166" y="13" width="20" height="4" rx="1.5" fill="#F5C451" />
        <line x1="154" y1="-12" x2="198" y2="-12" stroke="#F5C451" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M154 -12 L147 4 L161 4 Z" fill="none" stroke="#FDE047" strokeWidth="1.5" />
        <path d="M198 -12 L191 4 L205 4 Z" fill="none" stroke="#FDE047" strokeWidth="1.5" />
        <text x="176" y="-22" textAnchor="middle" fill="#A7F3D0" fontSize="12" fontWeight="800">Justice</text>
      </g>

      {/* PERSONNAGE 3 : Habitant devant la table (corps complet visible de face/profil) */}
      <g transform="translate(262, 134)" className="konan-walk-bob" style={{ animationDelay: '0.5s' }}>
        <ellipse cx="18" cy="128" rx="17" ry="4" fill="#64748B" opacity="0.35" />
        <rect x="8" y="90" width="7.5" height="30" rx="3" fill="#334155" />
        <rect x="21" y="90" width="7.5" height="30" rx="3" fill="#334155" />
        <ellipse cx="11" cy="122" rx="6.5" ry="3" fill="#78350F" />
        <ellipse cx="25" cy="122" rx="6.5" ry="3" fill="#78350F" />

        <path d="M5 42 Q18 37 31 42 L34 92 L2 92 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.4" />
        <rect x="14" y="32" width="7.5" height="9" rx="3" fill="#5C341F" />
        <circle cx="18" cy="21" r="10.5" fill="#5C341F" />
        <circle cx="14.5" cy="20" r="1.4" fill="#FFFFFF" />
        <circle cx="14.5" cy="20" r="0.8" fill="#0F172A" />
        <circle cx="21.5" cy="20" r="1.4" fill="#FFFFFF" />
        <circle cx="21.5" cy="20" r="0.8" fill="#0F172A" />
        <path d="M14.5 25 Q18 27 21.5 25" fill="none" stroke="#FEF3C7" strokeWidth="1.3" strokeLinecap="round" />

        <path d="M4 46 L-4 68" fill="none" stroke="#5C341F" strokeWidth="6" strokeLinecap="round" />
        <circle cx="-4" cy="70" r="3.5" fill="#5C341F" />
        <path d="M32 46 L40 68" fill="none" stroke="#5C341F" strokeWidth="6" strokeLinecap="round" />
        <circle cx="40" cy="70" r="3.5" fill="#5C341F" />
      </g>
    </svg>
  );
}

/**
 * Choisit la voix française locale la plus naturelle et juvénile disponible en repli
 * (évite les vieilles voix robotiques de bureau quand une voix neurale/naturelle existe).
 */
function pickYouthfulFrenchVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const fr = voices.filter((v) => v.lang.toLowerCase().startsWith('fr'));
  if (fr.length === 0) return undefined;
  const preferredOrder = [
    /eloise|denise|henri.*online|online.*natural|natural/i,
    /google.*fran|am[eé]lie|audrey|thomas/i,
    /julie|lea|claire|celine/i,
  ];
  for (const rx of preferredOrder) {
    const match = fr.find((v) => rx.test(`${v.name} ${v.voiceURI}`));
    if (match) return match;
  }
  return fr[0];
}

export const OralStoryCard: React.FC<OralStoryCardProps> = ({ story }) => {
  const [beatIndex, setBeatIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPreparingVoice, setIsPreparingVoice] = useState(false);
  const [heardCompleted, setHeardCompleted] = useState(false);
  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';
  const canPlayAnyVoice = typeof Audio !== 'undefined' || speechSupported;
  const playRunRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCacheRef = useRef<Map<string, string>>(new Map());

  const beats = story.beats;
  const currentBeat = beats[beatIndex] ?? beats[0];
  const isLastBeat = beatIndex >= beats.length - 1;

  const stopVoice = useCallback(() => {
    playRunRef.current += 1;
    setIsSpeaking(false);
    setIsPreparingVoice(false);
    if (audioRef.current) {
      try {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {
        // Ignore media stop error
      }
      audioRef.current = null;
    }
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel error
      }
    }
  }, [speechSupported]);

  const speakFrom = useCallback(
    (startIndex: number) => {
      if (!canPlayAnyVoice || !beats[startIndex]) return;
      playRunRef.current += 1;
      const runId = playRunRef.current;

      if (audioRef.current) {
        try {
          audioRef.current.onended = null;
          audioRef.current.pause();
        } catch { /* noop */ }
        audioRef.current = null;
      }
      if (speechSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore browser cancel error
        }
      }

      const finishStory = () => {
        if (playRunRef.current !== runId) return;
        setIsSpeaking(false);
        setIsPreparingVoice(false);
        setHeardCompleted(true);
        try {
          soundFX.playCheckmarkPop();
        } catch {
          /* noop */
        }
      };

      const advanceAfter = (idx: number, playBeatFn: (next: number) => void) => {
        if (playRunRef.current !== runId) return;
        if (idx + 1 < beats.length) {
          window.setTimeout(() => { void playBeatFn(idx + 1); }, 280);
        } else {
          finishStory();
        }
      };

      const speakLocalFallback = (idx: number, playBeatFn: (next: number) => void) => {
        if (!speechSupported || playRunRef.current !== runId) {
          setIsSpeaking(false);
          setIsPreparingVoice(false);
          return;
        }
        setIsPreparingVoice(false);
        setIsSpeaking(true);

        const utterance = new SpeechSynthesisUtterance(beats[idx].narration);
        utterance.lang = 'fr-FR';
        utterance.rate = 1.01;
        utterance.pitch = 1.24; // Timbre plus jeune, moins monocorde

        const voices = window.speechSynthesis.getVoices?.() ?? [];
        const youthfulVoice = pickYouthfulFrenchVoice(voices);
        if (youthfulVoice) utterance.voice = youthfulVoice;

        utterance.onend = () => advanceAfter(idx, playBeatFn);
        utterance.onerror = () => {
          if (playRunRef.current === runId) {
            setIsSpeaking(false);
            setIsPreparingVoice(false);
          }
        };

        window.speechSynthesis.speak(utterance);
      };

      const playAudioSrc = (src: string, idx: number, playBeatFn: (next: number) => void): Promise<boolean> =>
        new Promise((resolve) => {
          if (typeof Audio === 'undefined' || playRunRef.current !== runId) {
            resolve(false);
            return;
          }
          const audio = new Audio(src);
          audioRef.current = audio;
          audio.onended = () => {
            if (audioRef.current === audio) audioRef.current = null;
            advanceAfter(idx, playBeatFn);
          };
          audio.onerror = () => {
            if (audioRef.current === audio) audioRef.current = null;
            resolve(false);
          };
          audio.onplay = () => {
            if (playRunRef.current !== runId) return;
            setIsPreparingVoice(false);
            setIsSpeaking(true);
            resolve(true);
          };
          audio.play().catch(() => {
            if (audioRef.current === audio) audioRef.current = null;
            resolve(false);
          });
        });

      const playBeat = async (idx: number) => {
        if (playRunRef.current !== runId || idx >= beats.length) {
          finishStory();
          return;
        }

        const beat = beats[idx];
        setBeatIndex(idx);

        // 1. Fichier audio pré-enregistré éventuel
        if (beat.audioSrc) {
          setIsPreparingVoice(true);
          const played = await playAudioSrc(beat.audioSrc, idx, playBeat);
          if (played || playRunRef.current !== runId) return;
        }

        // 2. Cache en mémoire ou vraie voix humaine/enfantine de KONAN (Gemini TTS)
        const cachedSrc = audioCacheRef.current.get(beat.id);
        if (cachedSrc) {
          const played = await playAudioSrc(cachedSrc, idx, playBeat);
          if (played || playRunRef.current !== runId) return;
        } else {
          setIsPreparingVoice(true);
          const res = await speakTutor(beat.narration, idx > 0 ? 1 : 0);
          if (playRunRef.current !== runId) return;
          if (res.ok && res.src) {
            audioCacheRef.current.set(beat.id, res.src);
            const played = await playAudioSrc(res.src, idx, playBeat);
            if (played || playRunRef.current !== runId) return;
          }
        }

        // 3. Repli local plus jeune si hors-ligne ou sans accès serveur
        speakLocalFallback(idx, playBeat);
      };

      void playBeat(startIndex);
    },
    [beats, canPlayAnyVoice, speechSupported],
  );

  useEffect(() => {
    return () => {
      playRunRef.current += 1;
      if (audioRef.current) {
        try {
          audioRef.current.onended = null;
          audioRef.current.pause();
        } catch { /* noop */ }
        audioRef.current = null;
      }
      if (speechSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          /* noop */
        }
      }
    };
  }, [speechSupported]);

  const goToBeat = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(beats.length - 1, nextIdx));
    const wasPlaying = isSpeaking;
    stopVoice();
    setBeatIndex(clamped);
    if (clamped === beats.length - 1) setHeardCompleted(true);
    if (wasPlaying) speakFrom(clamped);
  };

  if (!currentBeat) return null;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-slate-900/80 overflow-hidden shadow-xs">
      {/* En-tête sobre */}
      <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 bg-white/80 dark:bg-slate-950/50">
        <div className="min-w-0">
          <div className="text-[11px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
            Récit oral illustré {story.era ? `· ${story.era}` : ''}
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-white truncate">{story.title}</div>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200">
          Scène {beatIndex + 1} / {beats.length}
        </span>
      </div>

      {/* Scène animée (illustration studio animée en priorité, sinon dessin SVG) */}
      <div className="relative aspect-[16/9] w-full bg-slate-900 overflow-hidden">
        {currentBeat.imageSrc ? (
          <>
            <img
              key={currentBeat.id}
              src={currentBeat.imageSrc}
              alt={currentBeat.imageAlt || currentBeat.heading}
              className="w-full h-full object-cover object-center konan-ken-burns konan-scene-enter"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent pointer-events-none" />
          </>
        ) : (
          <StorySceneSvg key={currentBeat.id} sceneKey={currentBeat.sceneKey} />
        )}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-lg bg-slate-950/75 text-white text-xs font-semibold backdrop-blur-xs border border-white/10">
            {currentBeat.caption}
          </span>
          {isSpeaking && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/75 border border-white/10 text-amber-300 text-xs font-bold">
              <span className="inline-flex items-end gap-0.5 h-3">
                <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '0ms' }} />
                <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '180ms' }} />
                <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '340ms' }} />
              </span>
              En lecture
            </span>
          )}
        </div>
      </div>

      {/* Contrôles audio & narration lisible */}
      <div className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {canPlayAnyVoice && (
              <button
                type="button"
                onClick={() => (isSpeaking || isPreparingVoice ? stopVoice() : speakFrom(beatIndex))}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  isSpeaking || isPreparingVoice
                    ? 'bg-amber-100 text-amber-900 dark:bg-amber-400/20 dark:text-amber-200 border border-amber-300 dark:border-amber-400/40'
                    : 'bg-sky-600 hover:bg-sky-700 text-white shadow-xs'
                }`}
              >
                {isPreparingVoice ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : isSpeaking ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
                <span>
                  {isPreparingVoice
                    ? 'KONAN prépare sa voix…'
                    : isSpeaking
                    ? 'Mettre en pause'
                    : 'Écouter le récit'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                stopVoice();
                setBeatIndex(0);
                if (canPlayAnyVoice) speakFrom(0);
              }}
              title="Recommencer depuis la scène 1"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Rejouer</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={beatIndex === 0}
              onClick={() => goToBeat(beatIndex - 1)}
              aria-label="Scène précédente"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-default"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1 px-1">
              {beats.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => goToBeat(i)}
                  aria-label={`Aller à la scène ${i + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === beatIndex
                      ? 'w-5 bg-sky-600 dark:bg-sky-400'
                      : 'w-2 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              disabled={isLastBeat}
              onClick={() => goToBeat(beatIndex + 1)}
              aria-label="Scène suivante"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-default"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-950/60 border border-slate-200/80 dark:border-white/10 p-3 space-y-1">
          <div className="text-xs font-extrabold text-slate-900 dark:text-white">{currentBeat.heading}</div>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {currentBeat.narration}
          </p>
          {!canPlayAnyVoice && (
            <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
              Lecture vocale indisponible sur ce navigateur — fais défiler les scènes avec les flèches.
            </p>
          )}
        </div>

        {(isLastBeat || heardCompleted) && (
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-sky-50/90 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-400/25 konan-scene-enter">
            <div className="shrink-0">
              <KonanMascot pose={heardCompleted ? 'jump' : 'notes'} size={40} />
            </div>
            <p className="text-xs font-semibold text-sky-950 dark:text-sky-100 leading-snug">
              {story.konanPrompt}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
