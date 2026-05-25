import type { RaceParticipant } from '../types/race';

export const MIN_PARTICIPANTS = 2;
export const MAX_PARTICIPANTS = 20;

export function parseNames(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export function validateParticipantCount(count: number): string | null {
  if (count < MIN_PARTICIPANTS) {
    return `Нужно минимум ${MIN_PARTICIPANTS} участника.`;
  }
  if (count > MAX_PARTICIPANTS) {
    return `Максимум ${MAX_PARTICIPANTS} участников.`;
  }
  return null;
}

export function createParticipantId(): string {
  return `p-${crypto.randomUUID().slice(0, 8)}`;
}

export function mergeParticipants(
  names: string[],
  existing: RaceParticipant[],
): RaceParticipant[] {
  const byName = new Map(existing.map((p) => [p.name, p]));

  return names.map((name) => {
    const prev = byName.get(name);
    if (prev) return { ...prev, name };
    return {
      id: createParticipantId(),
      name,
      designId: '',
    };
  });
}
