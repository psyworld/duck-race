import { DuckCharacter } from '../components/characters/DuckCharacter';
import type { CharacterDesign, RaceTheme } from '../types/race';

interface CharacterRendererProps {
  theme: RaceTheme;
  design: CharacterDesign;
  size?: number;
  bobOffset?: number;
  className?: string;
}

/** Renders a race character for the active theme — decoupled from track/environment */
export function CharacterRenderer({ theme, design, size, bobOffset, className }: CharacterRendererProps) {
  switch (theme.characterType) {
    case 'duck':
      return <DuckCharacter design={design} size={size} bobOffset={bobOffset} className={className} />;
    default:
      return <DuckCharacter design={design} size={size} bobOffset={bobOffset} className={className} />;
  }
}
