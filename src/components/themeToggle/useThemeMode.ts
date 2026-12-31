import { useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'theme';

/** O script no index.html já escolheu o tema antes da primeira pintura; aqui só lemos. */
const currentMode = (): ThemeMode =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

const hasSavedMode = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
};

export const useThemeMode = (): { mode: ThemeMode; toggle: () => void } => {
  const [mode, setMode] = useState<ThemeMode>(currentMode);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  // Enquanto a pessoa não escolhe, o site acompanha o sistema.
  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = (event: MediaQueryListEvent): void => {
      if (!hasSavedMode()) setMode(event.matches ? 'dark' : 'light');
    };
    system.addEventListener('change', follow);
    return () => {
      system.removeEventListener('change', follow);
    };
  }, []);

  const toggle = (): void => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Sem armazenamento (navegação privada), a escolha vale só para esta visita.
    }
  };

  return { mode, toggle };
};
