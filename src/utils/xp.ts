export function xpToLevel(xp: number): number {
  // Level curve: each level requires 100 * level XP
  let level = 1;
  let threshold = 0;
  while (level < 100) {
    threshold += level * 100;
    if (xp < threshold) break;
    level++;
  }
  return Math.min(level, 100);
}

export function xpForNextLevel(
  currentXp: number,
): { current: number; needed: number; level: number } {
  const level = xpToLevel(currentXp);
  let threshold = 0;
  for (let l = 1; l < level; l++) threshold += l * 100;
  const needed = level * 100;
  return { current: currentXp - threshold, needed, level };
}
