import { DuckCharacter } from '../characters/DuckCharacter';
import type { CharacterDesign } from '../../types/race';

interface RaceLaneProps {
  name: string;
  design: CharacterDesign;
  progress: number;
  bobPhase: number;
  isWinner?: boolean;
  showName?: boolean;
}

export function RaceLaneCharacter({
  name,
  design,
  progress,
  bobPhase,
  isWinner = false,
  showName = true,
}: RaceLaneProps) {
  const bob = Math.sin(bobPhase) * 3;
  const size = isWinner ? 56 : 44;

  return (
    <div
      className={`race-character${isWinner ? ' race-character--winner' : ''}`}
      style={{ left: `calc(4% + ${progress * 88}% - ${size * 0.5}px)` }}
    >
      {showName && <span className="race-character-name">{name}</span>}
      <DuckCharacter design={design} size={size} bobOffset={bob} />
    </div>
  );
}
