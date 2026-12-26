import React, { createContext, useContext, useState, useEffect } from 'react';
import { autoThemeAt } from '../lib/dayPhase';

/** Thème affiché. */
export type ThemeMode = 'dark' | 'light';
/**
 * Choix de l'élève : « auto » suit l'heure (mode nuit de 19 h à 5 h), « light » / « dark » imposent.
 * Par défaut : jour (fondateur 2026-12-26). Le mode nuit et l'automatique restent dans les paramètres.
 */
export type ThemePreference = 'auto' | ThemeMode;

interface ThemeContextType {
  theme: ThemeMode;
  preference: ThemePreference;
  toggleTheme: () => void;
  setTheme: (mode: ThemePreference) => void;
  isLight: boolean;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'dark',
  preference: 'auto',
  toggleTheme: () => {},
  setTheme: () => {},
  isLight: false,
});

// Fondateur 2026-12-26 : MODE JOUR PAR DÉFAUT, même le soir (le mode nuit automatique de 19 h à 5 h
// donnait une appli sombre et lourde à l'heure où les élèves révisent). Nouvelle clé v3 :
// « automatique » de l'ancienne clé (mis par l'accueil, pas choisi) → jour ; un « nuit » imposé est gardé.
const THEME_PREF_KEY = 'konan_theme_pref_v3';
const OLD_THEME_PREF_KEY = 'konan_theme_pref_v2';

const nowTheme = (): ThemeMode => autoThemeAt(new Date().getHours());

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preference, setPreference] = useState<ThemePreference>(() => {
    try {
      const saved = localStorage.getItem(THEME_PREF_KEY);
      if (saved === 'light' || saved === 'dark' || saved === 'auto') return saved;
      if (localStorage.getItem(OLD_THEME_PREF_KEY) === 'dark') return 'dark';
    } catch {}
    return 'light';
  });
  // En automatique : l'heure est relue chaque minute et quand l'appli revient au premier plan
  const [autoTheme, setAutoTheme] = useState<ThemeMode>(nowTheme);
  useEffect(() => {
    if (preference !== 'auto') return;
    const refresh = () => setAutoTheme(nowTheme());
    refresh();
    const timer = window.setInterval(refresh, 60_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [preference]);
  const theme: ThemeMode = preference === 'auto' ? autoTheme : preference;

  // Pendant l'écran d'ouverture (bleu ciel), la barre du haut reste bleu ciel :
  // la couleur du thème est mémorisée et appliquée quand l'écran disparaît.
  const setStatusBarColor = (color: string) => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    meta.setAttribute('data-app-color', color);
    if (!document.getElementById('konan-splash')) meta.setAttribute('content', color);
  };

  const applyTheme = (mode: ThemeMode) => {
    const root = document.documentElement;
    if (mode === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
      root.setAttribute('data-theme', 'light');
      document.body.classList.remove('dark');
      document.body.classList.add('light');
      document.body.setAttribute('data-theme', 'light');
      setStatusBarColor('#E7ECF3');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      document.body.classList.remove('light');
      document.body.classList.add('dark');
      document.body.setAttribute('data-theme', 'dark');
      setStatusBarColor('#0A0F1C');
    }
  };

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_PREF_KEY, preference);
    } catch {}
  }, [preference]);

  /** Bascule rapide : impose le contraire de ce qui est affiché. */
  const toggleTheme = () => {
    setPreference(theme === 'dark' ? 'light' : 'dark');
  };

  const setTheme = (mode: ThemePreference) => {
    setPreference(mode);
  };

  return (
    <ThemeContext.Provider value={{ theme, preference, toggleTheme, setTheme, isLight: theme === 'light' }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
