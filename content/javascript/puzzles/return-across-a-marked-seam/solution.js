function seamReturn(start, end, target, turns, forbidden) {
  if (forbidden.includes(start) || forbidden.includes(end)) {
    return null;
  }
  const low = Math.min(start, end);
  const high = Math.max(start, end);
  return turns.find(turn => !forbidden.includes(turn) &&
    ((turn > high && target >= high && target < turn) ||
      (turn < low && target <= low && target > turn))) ?? null;
}
