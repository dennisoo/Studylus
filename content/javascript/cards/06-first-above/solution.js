function firstAbove(numbers, limit) {
  for (const n of numbers) {
    if (n > limit) return n;
  }
  return null;
}
