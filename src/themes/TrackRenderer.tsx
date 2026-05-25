import type { ReactNode } from 'react';
import { PoolEnvironment } from './duck-pool/PoolEnvironment';

interface TrackRendererProps {
  trackType: string;
  laneCount: number;
  highlightLane?: number | null;
  children: ReactNode;
}

/** Renders race track/environment — decoupled from character type */
export function TrackRenderer({ trackType, laneCount, highlightLane, children }: TrackRendererProps) {
  switch (trackType) {
    case 'pool-lanes':
      return (
        <PoolEnvironment laneCount={laneCount} highlightLane={highlightLane}>
          {children}
        </PoolEnvironment>
      );
    default:
      return (
        <PoolEnvironment laneCount={laneCount} highlightLane={highlightLane}>
          {children}
        </PoolEnvironment>
      );
  }
}
