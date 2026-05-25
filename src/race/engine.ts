import type { FinishResult, RaceParticipant } from '../types/race';
import { shuffle } from '../utils/random';
import { RACE_DURATION_MS } from './constants';

export interface ProgressKeyframe {
  /** 0..1 normalized time within race */
  t: number;
  /** 0..1 progress along lane */
  progress: number;
}

export interface RacerTimeline {
  participantId: string;
  keyframes: ProgressKeyframe[];
  finalProgress: number;
}

export interface RacePlan {
  finishOrder: FinishResult[];
  timelines: RacerTimeline[];
  durationMs: number;
}

function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/** Fair random finish order — equal chance per participant */
export function computeFinishOrder(participants: RaceParticipant[]): FinishResult[] {
  const shuffled = shuffle(participants);
  return shuffled.map((p, index) => ({
    participantId: p.id,
    rank: index + 1,
  }));
}

function buildTimeline(
  participantId: string,
  rank: number,
  total: number,
  seed: number,
): RacerTimeline {
  const rankIndex = rank - 1;
  const gap = 0.012 + (total > 10 ? 0.004 : 0.008);
  const finalProgress = 1 - rankIndex * gap;

  const waypointCount = 24;
  const keyframes: ProgressKeyframe[] = [];
  const rng = mulberry32(seed);

  for (let i = 0; i <= waypointCount; i++) {
    const t = i / waypointCount;
    let base = easeInOutCubic(t) * finalProgress;

    if (i > 0 && i < waypointCount) {
      const wave = Math.sin(t * Math.PI * (2 + rng() * 3)) * 0.06;
      const jitter = (rng() - 0.5) * 0.05;
      const fade = Math.sin(t * Math.PI);
      base += (wave + jitter) * fade;
    }

    keyframes.push({ t, progress: clamp(base, 0, finalProgress) });
  }

  keyframes[keyframes.length - 1] = { t: 1, progress: finalProgress };

  return { participantId, keyframes, finalProgress };
}

function mulberry32(seed: number): () => number {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildRacePlan(participants: RaceParticipant[]): RacePlan {
  const finishOrder = computeFinishOrder(participants);
  const rankById = new Map(finishOrder.map((f) => [f.participantId, f.rank]));

  const timelines = participants.map((p, i) =>
    buildTimeline(p.id, rankById.get(p.id) ?? participants.length, participants.length, Date.now() + i * 997),
  );

  return {
    finishOrder,
    timelines,
    durationMs: RACE_DURATION_MS,
  };
}

export function interpolateProgress(timeline: RacerTimeline, elapsedMs: number, durationMs: number): number {
  const t = clamp(elapsedMs / durationMs, 0, 1);
  const { keyframes } = timeline;

  if (t <= keyframes[0].t) return keyframes[0].progress;
  if (t >= keyframes[keyframes.length - 1].t) return keyframes[keyframes.length - 1].progress;

  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (t >= a.t && t <= b.t) {
      const local = (t - a.t) / (b.t - a.t);
      const smooth = easeInOutCubic(local);
      return a.progress + (b.progress - a.progress) * smooth;
    }
  }

  return keyframes[keyframes.length - 1].progress;
}
