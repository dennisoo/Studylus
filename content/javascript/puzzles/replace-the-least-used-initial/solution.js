function changeInitial(line, letter) {
  const seen = new Map();
  const words = [...line.matchAll(/[a-z]+/g)];
  for (const [index,match] of words.entries()) {
    const initial = match[0][0];
    const record = seen.get(initial);
    seen.set(initial,[(record?.[0] ?? 0) + 1,index]);
  }
  let selected = "";
  let count = Infinity;
  let last = -1;
  for (const [initial,[number,recent]] of seen) {
    if (number < count || (number === count && recent > last)) {
      count = number;
      last = recent;
      selected = initial;
    }
  }
  return line.replace(/[a-z]+/g,(word) => word[0] === selected ? letter + word.slice(1) : word);
}
