import { useEffect, useRef, useState } from 'react';
import type { FinishResult, RaceParticipant } from '../../types/race';
import { getDesignById } from '../../themes/duck-pool/designs';
import { TrackRenderer } from '../../themes/TrackRenderer';
import { DEFAULT_THEME_ID, getThemeById } from '../../themes/registry';
import { interpolateProgress, type RacePlan } from '../../race/engine';
import { RaceLaneCharacter } from './RaceLane';

interface RaceArenaProps {
  participants: RaceParticipant[];
  plan: RacePlan;
  onRaceComplete: () => void;
  isFinished: boolean;
  winnerId: string | null;
}

export function RaceArena({
  participants,
  plan,
  onRaceComplete,
  isFinished,
  winnerId,
}: RaceArenaProps) {
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [bobPhase, setBobPhase] = useState(0);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);
  const completedRef = useRef(false);

  useEffect(() => {
    completedRef.current = false;
    startRef.current = null;

    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now;
      const elapsed = now - startRef.current;

      const next: Record<string, number> = {};
      for (const timeline of plan.timelines) {
        next[timeline.participantId] = interpolateProgress(timeline, elapsed, plan.durationMs);
      }
      setProgressMap(next);
      setBobPhase(elapsed / 200);

      if (elapsed >= plan.durationMs) {
        if (!completedRef.current) {
          completedRef.current = true;
          onRaceComplete();
        }
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [plan, onRaceComplete]);

  const theme = getThemeById(DEFAULT_THEME_ID);
  const winnerLaneIndex = winnerId
    ? participants.findIndex((p) => p.id === winnerId)
    : null;

  return (
    <TrackRenderer
      trackType={theme.trackType}
      laneCount={participants.length}
      highlightLane={isFinished ? winnerLaneIndex : null}
    >
      {participants.map((p, laneIndex) => {
        const design = getDesignById(p.designId);
        if (!design) return null;
        const progress = progressMap[p.id] ?? 0;
        const isWinner = isFinished && p.id === winnerId;

        const lanePct = 100 / participants.length;

        return (
          <div
            key={p.id}
            className="race-lane-row"
            style={{
              top: `${laneIndex * lanePct}%`,
              height: `${lanePct}%`,
            }}
          >
            <RaceLaneCharacter
              name={p.name}
              design={design}
              progress={Math.min(progress, 0.92)}
              bobPhase={bobPhase + laneIndex * 0.7}
              isWinner={isWinner}
              showName={!isFinished}
            />
          </div>
        );
      })}
    </TrackRenderer>
  );
}

export function getWinnerFromResults(results: FinishResult[]): string | null {
  const winner = results.find((r) => r.rank === 1);
  return winner?.participantId ?? null;
}
