function topScores(scores, n) {
  if (n <= 0) return [];
  return [...scores].sort((a, b) => b - a).slice(0, n);
}
