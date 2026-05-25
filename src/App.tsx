import { useCallback, useEffect, useMemo, useState } from 'react';
import type { AppPhase, FinishResult, RaceParticipant } from './types/race';
import { SetupPanel } from './components/setup/SetupPanel';
import { RaceArena, getWinnerFromResults } from './components/race/RaceArena';
import { RaceCountdown } from './components/race/RaceCountdown';
import { ResultsPanel } from './components/results/ResultsPanel';
import { Confetti } from './components/effects/Confetti';
import { DesktopWarning } from './components/layout/DesktopWarning';
import { useViewportWidth } from './hooks/useViewportWidth';
import { buildRacePlan, type RacePlan } from './race/engine';
import {
  assignUniqueDesigns,
  shuffleDesignAssignments,
} from './themes/duck-pool/designs';
import { DEFAULT_THEME_ID, getThemeById } from './themes/registry';
import { loadState, saveState, clearState } from './storage/persistence';
import {
  mergeParticipants,
  parseNames,
  validateParticipantCount,
} from './utils/participants';
import './App.css';

function applyDesigns(
  participants: RaceParticipant[],
  designMap: Map<string, string>,
): RaceParticipant[] {
  return participants.map((p) => ({
    ...p,
    designId: designMap.get(p.id) ?? p.designId,
  }));
}

function ensureDesigns(participants: RaceParticipant[]): RaceParticipant[] {
  const needsAssign = participants.some((p) => !p.designId);
  const designIds = new Set(participants.map((p) => p.designId).filter(Boolean));
  const hasDuplicates = designIds.size < participants.filter((p) => p.designId).length;

  if (participants.length === 0) return participants;
  if (!needsAssign && !hasDuplicates && designIds.size === participants.length) {
    return participants;
  }

  const map = assignUniqueDesigns(participants);
  return applyDesigns(participants, map);
}

export default function App() {
  const theme = getThemeById(DEFAULT_THEME_ID);
  const { isTooNarrow } = useViewportWidth();

  const [namesText, setNamesText] = useState('');
  const [participants, setParticipants] = useState<RaceParticipant[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<AppPhase>('setup');
  const [racePlan, setRacePlan] = useState<RacePlan | null>(null);
  const [finishOrder, setFinishOrder] = useState<FinishResult[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const saved = loadState();
    if (saved) {
      setNamesText(saved.namesText);
      setParticipants(ensureDesigns(saved.participants));
    }
  }, []);

  useEffect(() => {
    if (participants.length === 0 && !namesText.trim()) return;
    saveState({
      themeId: theme.id,
      namesText,
      participants,
    });
  }, [namesText, participants, theme.id]);

  const syncParticipantsFromText = useCallback(
    (text: string, prev: RaceParticipant[]) => {
      const names = parseNames(text);
      const merged = mergeParticipants(names, prev);
      return ensureDesigns(merged);
    },
    [],
  );

  const handleNamesChange = (text: string) => {
    if (phase !== 'setup') return;
    setNamesText(text);
    setError(null);
    setParticipants((prev) => syncParticipantsFromText(text, prev));
  };

  const validateAndGetParticipants = (): RaceParticipant[] | null => {
    const names = parseNames(namesText);
    const validationError = validateParticipantCount(names.length);
    if (validationError) {
      setError(validationError);
      return null;
    }
    const synced = ensureDesigns(mergeParticipants(names, participants));
    setParticipants(synced);
    setError(null);
    return synced;
  };

  const startRace = () => {
    const synced = validateAndGetParticipants();
    if (!synced) return;

    const plan = buildRacePlan(synced);
    setRacePlan(plan);
    setFinishOrder(plan.finishOrder);
    setPhase('racing');
    setShowConfetti(false);
  };

  const handleRaceComplete = useCallback(() => {
    setPhase('finished');
    setShowConfetti(true);
  }, []);

  const handleRaceAgain = () => {
    startRace();
  };

  const handleClear = () => {
    setNamesText('');
    setParticipants([]);
    setError(null);
    setPhase('setup');
    setRacePlan(null);
    setFinishOrder([]);
    setShowConfetti(false);
    clearState();
  };

  const handleShuffleDucks = () => {
    if (participants.length === 0) return;
    const map = shuffleDesignAssignments(participants);
    setParticipants(applyDesigns(participants, map));
  };

  const handleResetDesigns = () => {
    if (participants.length === 0) return;
    const map = assignUniqueDesigns(participants);
    setParticipants(applyDesigns(participants, map));
  };

  const winnerId = useMemo(
    () => (finishOrder.length ? getWinnerFromResults(finishOrder) : null),
    [finishOrder],
  );

  const isEditingDisabled = phase === 'racing';

  return (
    <div className="app">
      <DesktopWarning visible={isTooNarrow} />
      <Confetti active={showConfetti && phase === 'finished'} />

      <main
        className={`app-layout${phase === 'racing' ? ' app-layout--race-only' : ''}`}
      >
        {phase === 'setup' && (
          <SetupPanel
            namesText={namesText}
            onNamesChange={handleNamesChange}
            participants={participants}
            error={error}
            disabled={isEditingDisabled}
            onStartRace={startRace}
            onClear={handleClear}
            onShuffleDucks={handleShuffleDucks}
            onResetDesigns={handleResetDesigns}
          />
        )}

        {phase === 'finished' && racePlan && (
          <ResultsPanel
            participants={participants}
            finishOrder={finishOrder}
            onRaceAgain={handleRaceAgain}
            onShuffleDucks={() => {
              handleShuffleDucks();
            }}
            onClear={handleClear}
          />
        )}

        <section className="arena-section card">
          {phase === 'setup' && participants.length === 0 && (
            <div className="arena-placeholder">
              <div className="placeholder-duck">🦆</div>
              <p>Добавьте участников и нажмите Start race</p>
            </div>
          )}

          {phase === 'setup' && participants.length > 0 && (
            <div className="arena-preview">
              <p className="arena-preview-text">
                {participants.length} уточек готовы к старту
              </p>
            </div>
          )}

          {(phase === 'racing' || phase === 'finished') && racePlan && (
            <>
              <RaceArena
                participants={participants}
                plan={racePlan}
                onRaceComplete={handleRaceComplete}
                isFinished={phase === 'finished'}
                winnerId={winnerId}
              />
              {phase === 'racing' && <RaceCountdown />}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
