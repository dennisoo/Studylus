function weekSwaps(first, second) {
  const result = [];
  for (let i = 0; i + 1 < first.length; i += 1) {
    if (first[i] !== first[i + 1] && first[i] === second[i + 1] && first[i + 1] === second[i]) result.push([i,i + 1]);
  }
  return result;
}
