function wordFreq(text) {
  const counts = {};
  for (const raw of text.trim().split(/\s+/)) {
    if (raw.length === 0) continue;
    const word = raw.toLowerCase();
    counts[word] = (Object.hasOwn(counts, word) ? counts[word] : 0) + 1;
  }
  return counts;
}
