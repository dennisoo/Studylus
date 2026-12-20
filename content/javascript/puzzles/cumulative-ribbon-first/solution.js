function lastingLead(changes, target) {
  let score = 0;
  let start = 0;
  for (let i = 0; i < changes.length; i++) {
    score += changes[i];
    if (score <= target) {
      start = i + 1;
    }
  }
  return start < changes.length ? start : -1;
}
