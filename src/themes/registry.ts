import type { RaceTheme } from '../types/race';
import { DUCK_DESIGNS } from './duck-pool/designs';

export const DUCK_POOL_THEME: RaceTheme = {
  id: 'duck-pool',
  title: 'Duck Pool',
  characterType: 'duck',
  trackType: 'pool-lanes',
  characterDesigns: DUCK_DESIGNS,
};

export const THEMES: RaceTheme[] = [DUCK_POOL_THEME];

export function getThemeById(id: string): RaceTheme {
  return THEMES.find((t) => t.id === id) ?? DUCK_POOL_THEME;
}

export const DEFAULT_THEME_ID = DUCK_POOL_THEME.id;
