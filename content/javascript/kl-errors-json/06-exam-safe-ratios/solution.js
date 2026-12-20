function safeRatios(pairs) {
  const result = [];
  for (const pair of pairs) {
    if (!Array.isArray(pair) || pair.length < 2) continue;
    const [a, b] = pair;
    if (Number.isFinite(a) && Number.isFinite(b) && b !== 0) {
      result.push(Number((a / b).toFixed(2)));
    }
  }
  return result;
}
