import { useContext } from 'react';
import { ThemeContext, type ThemeMode } from '../contexts/ThemeContext';

export type { ThemeMode };

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe usarse dentro de un ThemeProvider.');
  }
  return context;
}
