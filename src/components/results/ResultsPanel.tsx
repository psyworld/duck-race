import type { CharacterDesign, FinishResult, RaceParticipant } from '../../types/race';
import { DuckCharacter } from '../characters/DuckCharacter';
import { getDesignById } from '../../themes/duck-pool/designs';

interface ResultsPanelProps {
  participants: RaceParticipant[];
  finishOrder: FinishResult[];
  onRaceAgain: () => void;
  onShuffleAndRace?: () => void;
  onShuffleDucks: () => void;
  onClear: () => void;
}

function getParticipant(participants: RaceParticipant[], id: string) {
  return participants.find((p) => p.id === id);
}

export function ResultsPanel({
  participants,
  finishOrder,
  onRaceAgain,
  onShuffleDucks,
  onClear,
}: ResultsPanelProps) {
  const winnerResult = finishOrder.find((r) => r.rank === 1);
  const winner = winnerResult ? getParticipant(participants, winnerResult.participantId) : null;
  const winnerDesign: CharacterDesign | undefined = winner
    ? getDesignById(winner.designId)
    : undefined;

  const sorted = [...finishOrder].sort((a, b) => a.rank - b.rank);

  return (
    <aside className="results-panel card">
      <div className="winner-block">
        {winnerDesign && (
          <div className="winner-duck">
            <DuckCharacter design={winnerDesign} size={80} />
          </div>
        )}
        <h2 className="winner-title">
          Победила уточка {winner?.name ?? '—'} 🦆
        </h2>
      </div>

      <h3 className="leaderboard-title">Leaderboard</h3>
      <ol className="leaderboard">
        {sorted.map((result) => {
          const p = getParticipant(participants, result.participantId);
          const design = p ? getDesignById(p.designId) : undefined;
          return (
            <li
              key={result.participantId}
              className={`leaderboard-item${result.rank === 1 ? ' leaderboard-item--first' : ''}`}
            >
              <span className="leaderboard-rank">{result.rank}</span>
              {design && <DuckCharacter design={design} size={28} />}
              <span className="leaderboard-name">{p?.name ?? '—'}</span>
              {result.rank === 1 && <span className="leaderboard-badge">🏆</span>}
            </li>
          );
        })}
      </ol>

      <div className="button-group">
        <button type="button" className="btn btn-primary" onClick={onRaceAgain}>
          Race again
        </button>
        <button type="button" className="btn btn-secondary" onClick={onShuffleDucks}>
          Shuffle ducks
        </button>
        <button type="button" className="btn btn-ghost" onClick={onClear}>
          Clear
        </button>
      </div>
    </aside>
  );
}
