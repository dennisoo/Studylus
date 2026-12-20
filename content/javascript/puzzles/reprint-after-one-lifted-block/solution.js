function liftedCuts(strip, proof) {
  function prefixMatches(text) {
    const matches = Array(text.length).fill(0);
    let start = 0;
    let end = 0;
    for (let index = 1; index < text.length; index += 1) {
      let count = index < end ? Math.min(matches[index - start], end - index) : 0;
      while (index + count < text.length && text[count] === text[index + count]) count += 1;
      matches[index] = count;
      if (index + count > end) {
        start = index;
        end = index + count;
      }
    }
    return matches;
  }
  const reverse = (text) => [...text].reverse().join("");
  const first = prefixMatches(proof + "!" + strip + strip);
  const last = prefixMatches(reverse(proof) + "!" + reverse(strip + strip));
  const size = proof.length;
  const cuts = [];
  for (let cut = 1; cut < size; cut += 1) {
    if (first[size + 1 + cut] + last[2 * size + 1 - cut] === size - 1) cuts.push(cut);
  }
  return cuts;
}
