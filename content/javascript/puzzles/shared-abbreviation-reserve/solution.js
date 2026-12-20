function distinctTags(words) {
  const frequency = new Map();
  function candidates(word) {
    const choices = [];
    for (let length = 1; length <= word.length; length += 1) {
      choices.push([word.slice(0, length), word.slice(-length)]);
    }
    return choices;
  }
  for (const word of new Set(words)) {
    for (const tag of new Set(candidates(word).flat())) {
      frequency.set(tag, (frequency.get(tag) ?? 0) + 1);
    }
  }
  return words.map((word) => candidates(word).flat().find((tag) => frequency.get(tag) === 1) ?? null);
}
