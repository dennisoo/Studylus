function voiceHeight(text) {
  const memo = new Map();
  function height(word) {
    if (memo.has(word)) {
      return memo.get(word);
    }
    let best = word === "a" || word === "bb" ? 0 : Infinity;
    for (let split = 1; split + 1 < word.length; split++) {
      const expected = split === word.length - split - 1 ? "a" : "b";
      if (word[split] === expected) {
        const left = height(word.slice(0, split));
        const right = height(word.slice(split + 1));
        best = Math.min(best, 1 + Math.max(left, right));
      }
    }
    memo.set(word, best);
    return best;
  }
  const value = height(text);
  return Number.isFinite(value) ? value : -1;
}
