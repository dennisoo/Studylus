function penScore(pens) {
  let total = 0;
  let previousMatched = false;
  for (let index = 0; index + 1 < pens.length; index += 2) {
    const first = pens[index];
    const second = pens[index + 1];
    const matches = first === second;
    if (!matches || !previousMatched) total += Math.min(first,second);
    previousMatched = matches;
  }
  return total;
}
