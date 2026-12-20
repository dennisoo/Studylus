function countWords(words) {
  const counts = {};
  for (const word of words) {
    counts[word] = (counts[word] ? counts[word] : 0) + 1;
  }
  return counts;
}
