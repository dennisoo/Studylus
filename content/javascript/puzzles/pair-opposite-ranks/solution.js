function rankPartners(values) {
  const order = [...values.keys()].sort((a, b) => values[a] - values[b] || a - b);
  const answer = Array(values.length).fill(-1);
  for (let lo = 0, hi = order.length - 1; lo < hi; lo++, hi--) {
    answer[order[lo]] = order[hi];
    answer[order[hi]] = order[lo];
  }
  return answer;
}
