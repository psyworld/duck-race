import type { RaceParticipant } from '../../types/race';
import { MAX_PARTICIPANTS, MIN_PARTICIPANTS } from '../../utils/participants';
import { DuckCharacter } from '../characters/DuckCharacter';
import { getDesignById } from '../../themes/duck-pool/designs';

interface SetupPanelProps {
  namesText: string;
  onNamesChange: (text: string) => void;
  participants: RaceParticipant[];
  error: string | null;
  disabled: boolean;
  onStartRace: () => void;
  onClear: () => void;
  onShuffleDucks: () => void;
  onResetDesigns: () => void;
}

export function SetupPanel({
  namesText,
  onNamesChange,
  participants,
  error,
  disabled,
  onStartRace,
  onClear,
  onShuffleDucks,
  onResetDesigns,
}: SetupPanelProps) {
  return (
    <aside className="setup-panel card">
      <header className="setup-header">
        <h1 className="app-title">Duck Race</h1>
        <p className="app-subtitle">Случайный победитель для вашей команды</p>
      </header>

      <label className="field-label" htmlFor="participants-input">
        Участники
        <span className="field-hint">
          {MIN_PARTICIPANTS}–{MAX_PARTICIPANTS} имён, по одному на строку
        </span>
      </label>
      <textarea
        id="participants-input"
        className="participants-input"
        value={namesText}
        onChange={(e) => onNamesChange(e.target.value)}
        disabled={disabled}
        placeholder={'Мила\nАлекс\nКоманда Backend\n...'}
        rows={10}
      />

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {participants.length > 0 && (
        <div className="duck-preview-list">
          <p className="preview-label">Ваши уточки</p>
          <ul className="duck-previews">
            {participants.map((p) => {
              const design = getDesignById(p.designId);
              return (
                <li key={p.id} className="duck-preview-item">
                  {design && <DuckCharacter design={design} size={32} />}
                  <span>{p.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="button-group">
        <button type="button" className="btn btn-primary" onClick={onStartRace} disabled={disabled}>
          Start race
        </button>
        <button type="button" className="btn btn-secondary" onClick={onShuffleDucks} disabled={disabled}>
          Shuffle ducks
        </button>
        <button type="button" className="btn btn-secondary" onClick={onResetDesigns} disabled={disabled}>
          Reset duck designs
        </button>
        <button type="button" className="btn btn-ghost" onClick={onClear} disabled={disabled}>
          Clear
        </button>
      </div>
    </aside>
  );
}
