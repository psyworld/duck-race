import { useEffect, useState } from 'react';
import { RACE_DURATION_MS } from '../../race/constants';

export function RaceCountdown() {
  const [remaining, setRemaining] = useState(RACE_DURATION_MS / 1000);
  const [started] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      const elapsed = Date.now() - started;
      const left = Math.max(0, Math.ceil((RACE_DURATION_MS - elapsed) / 1000));
      setRemaining(left);
      if (left <= 0) clearInterval(id);
    }, 100);
    return () => clearInterval(id);
  }, [started]);

  return (
    <div className="race-timer" aria-live="polite">
      {remaining > 0 ? `${remaining} сек` : 'Финиш!'}
    </div>
  );
}
