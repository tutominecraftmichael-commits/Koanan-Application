/**
 * Après le film : « Comment ça marche » (le parcours en 4 étapes) puis ce que KONAN apporte
 * (fondateur, 2026-12-14 : « on montre un peu les fonctionnalités, comment le parcours, comment ça marche »).
 * La peluche de KONAN accompagne la lecture et suit le curseur des yeux (LookingPlush).
 * Apparition douce au défilement (IntersectionObserver, une classe ajoutée une seule fois).
 */
import React, { useEffect, useRef } from 'react';
import { BookOpen, CalendarCheck, Camera, Flame, HeartPulse, MessageCircleQuestion, PenLine, Timer, Trophy } from 'lucide-react';
import { LookingPlush } from './LookingPlush';
import { IconTile, type Tone } from '../../onboarding/burnout/ui';

const INK = '#0B1530';

const STYLES = `
.kff-reveal { opacity: 0; transform: translate3d(0, 28px, 0); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1); }
.kff-reveal.is-in { opacity: 1; transform: none; }
.kff-card { transition: transform .25s ease, box-shadow .25s ease; }
@media (hover: hover) { .kff-card:hover { transform: translateY(-4px); box-shadow: 0 18px 40px rgba(37,99,235,.14); } }
.kff-how { display: grid; grid-template-columns: 1fr; gap: 28px; align-items: start; }
.kff-plush { display: flex; flex-direction: column; align-items: center; }
@media (min-width: 900px) {
  .kff-how { grid-template-columns: 360px 1fr; gap: 56px; }
  .kff-plush { position: sticky; top: 14vh; }
}
.kff-grid { display: grid; grid-template-columns: 1fr; gap: 14px; }
@media (min-width: 640px) { .kff-grid { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1000px) { .kff-grid { grid-template-columns: 1fr 1fr 1fr; } }
@media (prefers-reduced-motion: reduce) { .kff-reveal { transition: none; opacity: 1; transform: none; } }
`;

/** Ajoute « is-in » aux éléments .kff-reveal quand ils entrent à l'écran. */
function useReveal(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      }
    }, { threshold: 0.18 });
    root.querySelectorAll('.kff-reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ref]);
}

const STEPS: Array<{ icon: React.ElementType; tone: Tone; title: string; text: string }> = [
  { icon: Camera, tone: 'blue', title: 'Photographie ton emploi du temps', text: 'KONAN lit tes cours de la semaine, jour par jour et matière par matière.' },
  { icon: HeartPulse, tone: 'rose', title: 'Réponds à 5 questions', text: 'Sommeil, fin des cours, habitudes : KONAN mesure ton risque de surmenage avant de te faire travailler.' },
  { icon: CalendarCheck, tone: 'violet', title: 'Reçois ta semaine de révision', text: 'Des séances courtes, placées là où tu as vraiment du temps. Le rythme se négocie avec toi.' },
  { icon: Flame, tone: 'sky', title: 'Révise chaque jour, allume ta bougie', text: 'Une mini-leçon, un exercice type devoir, une quête : ta bougie s’allume et ta série grandit.' },
];

const FEATURES: Array<{ icon: React.ElementType; tone: Tone; title: string; text: string; badge?: string }> = [
  { icon: BookOpen, tone: 'blue', title: 'Des cours complets', text: 'Le programme de ta classe, découpé en mini-leçons claires, avec des schémas.' },
  { icon: PenLine, tone: 'orange', title: 'Exercices type devoir', text: 'Tu cherches sur papier, puis la correction avance pas à pas pour vérifier chaque étape.' },
  { icon: Timer, tone: 'amber', title: 'Devoirs blancs', text: 'Avant un devoir, entraîne-toi sur un sujet complet et chronométré, comme le jour J.' },
  { icon: MessageCircleQuestion, tone: 'violet', title: '« Je ne comprends pas »', text: 'Ton tuteur t’explique autrement, à l’écrit ou à l’oral, jusqu’à ce que ce soit clair.', badge: 'Pro' },
  { icon: Flame, tone: 'sky', title: 'Bougie et quêtes', text: 'Une série à garder allumée et des quêtes adaptées à ta semaine de cours.' },
  { icon: Trophy, tone: 'emerald', title: 'La ligue de la semaine', text: 'Gagne de l’XP en révisant et monte de division avec les autres élèves.' },
];

export const FilmFeatures: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} id="kf-features" aria-label="Comment marche KONAN" style={{ position: 'relative', background: 'linear-gradient(180deg, #FFF7ED 0%, #EAF3FF 18%, #F1F7FF 60%, #FFF7ED 100%)', color: INK, padding: '14vh 6vw 10vh' }}>
      <style>{STYLES}</style>
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>
        {/* Comment ça marche */}
        <div className="kff-how">
          <div className="kff-plush">
            <LookingPlush size={240} />
            <div className="kff-reveal" style={{ marginTop: 14, position: 'relative', maxWidth: 300, background: '#FFFFFF', border: '1px solid #DBEAFE', borderRadius: 18, padding: '12px 16px', fontWeight: 700, fontSize: 15, lineHeight: 1.4, textAlign: 'center', boxShadow: '0 10px 30px rgba(37,99,235,.10)' }}>
              <span aria-hidden="true" style={{ position: 'absolute', top: -8, left: '50%', marginLeft: -8, width: 16, height: 16, background: '#FFFFFF', borderLeft: '1px solid #DBEAFE', borderTop: '1px solid #DBEAFE', transform: 'rotate(45deg)' }} />
              Salut ! Je te montre comment ça marche.
            </div>
          </div>
          <div>
            <p className="kff-reveal" style={{ margin: 0, color: '#2563EB', fontWeight: 800, letterSpacing: '.14em', textTransform: 'uppercase', fontSize: 13 }}>Comment ça marche</p>
            <h2 className="kff-reveal" style={{ margin: '10px 0 0', fontSize: 'clamp(2rem, 6vw, 3.4rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
              Ta semaine de révision en <span style={{ color: '#2563EB' }}>4 étapes</span>.
            </h2>
            <ol style={{ listStyle: 'none', margin: '28px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {STEPS.map((s, i) => (
                <li key={s.title} className="kff-reveal kff-card" style={{ transitionDelay: `${i * 90}ms`, display: 'flex', gap: 16, alignItems: 'flex-start', background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 20, padding: '18px 18px', boxShadow: '0 1px 3px rgba(15,23,42,.06)' }}>
                  <span style={{ position: 'relative' }}>
                    <IconTile tone={s.tone} icon={s.icon} size={52} solid />
                    <span style={{ position: 'absolute', right: -6, top: -6, width: 22, height: 22, borderRadius: '50%', background: INK, color: '#fff', fontSize: 12, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>{i + 1}</span>
                  </span>
                  <span>
                    <span style={{ display: 'block', fontWeight: 800, fontSize: 18, lineHeight: 1.25 }}>{s.title}</span>
                    <span style={{ display: 'block', marginTop: 6, color: '#475569', fontSize: 15, lineHeight: 1.55 }}>{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Ce que KONAN t'apporte */}
        <div style={{ marginTop: '14vh' }}>
          <p className="kff-reveal" style={{ margin: 0, color: '#2563EB', fontWeight: 800, letterSpacing: '.14em', textTransform: 'uppercase', fontSize: 13, textAlign: 'center' }}>Dans KONAN</p>
          <h2 className="kff-reveal" style={{ margin: '10px auto 0', maxWidth: 760, textAlign: 'center', fontSize: 'clamp(2rem, 6vw, 3.4rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
            Tout ce qu’il faut pour <span style={{ color: '#2563EB' }}>réussir</span>.
          </h2>
          <div className="kff-grid" style={{ marginTop: 30 }}>
            {FEATURES.map((f, i) => (
              <div key={f.title} className="kff-reveal kff-card" style={{ transitionDelay: `${(i % 3) * 90}ms`, background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 20, padding: 20, boxShadow: '0 1px 3px rgba(15,23,42,.06)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <IconTile tone={f.tone} icon={f.icon} size={46} />
                  {f.badge && <span style={{ fontSize: 12, fontWeight: 900, color: '#FFFFFF', background: '#2563EB', borderRadius: 999, padding: '4px 10px' }}>{f.badge}</span>}
                </div>
                <div style={{ marginTop: 14, fontWeight: 800, fontSize: 18 }}>{f.title}</div>
                <div style={{ marginTop: 6, color: '#475569', fontSize: 15, lineHeight: 1.55 }}>{f.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FilmFeatures;
