function countWords(words) {
  const counts = {};
  for (const word of words) {
    counts[word] = (Object.hasOwn(counts, word) ? counts[word] : 0) + 1;
  }
  return counts;
}
