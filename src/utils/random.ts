export function randomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function pickUnique<T>(pool: T[], count: number): T[] {
  if (count > pool.length) {
    throw new Error(`Cannot pick ${count} unique items from pool of ${pool.length}`);
  }
  return shuffle(pool).slice(0, count);
}

export function sample<T>(arr: T[]): T {
  return arr[randomInt(arr.length)];
}
