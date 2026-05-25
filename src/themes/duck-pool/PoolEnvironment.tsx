import type { ReactNode } from 'react';

interface PoolEnvironmentProps {
  laneCount: number;
  children: ReactNode;
  highlightLane?: number | null;
}

export function PoolEnvironment({ laneCount, children, highlightLane }: PoolEnvironmentProps) {
  const laneHeight = Math.min(56, Math.max(36, 480 / laneCount));

  return (
    <div className="pool-environment">
      <div className="pool-sky" />
      <div className="pool-deck">
        <div className="pool-header">
          <span className="pool-label pool-label--start">Старт</span>
          <span className="pool-title">Бассейн</span>
          <span className="pool-label pool-label--finish">Финиш</span>
        </div>

        <div className="pool-water" style={{ '--lane-height': `${laneHeight}px` } as React.CSSProperties}>
          <div className="pool-lanes">
            {Array.from({ length: laneCount }, (_, i) => (
              <div
                key={i}
                className={`pool-lane${highlightLane === i ? ' pool-lane--winner' : ''}`}
                style={{ height: laneHeight }}
              >
                <div className="lane-ropes" />
                <div className="lane-water-shimmer" />
              </div>
            ))}
          </div>

          <div className="pool-finish-line" aria-hidden>
            <div className="finish-line-stripes" />
          </div>

          <div className="pool-characters-layer">{children}</div>
        </div>
      </div>
    </div>
  );
}
