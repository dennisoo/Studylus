function inkPrefix(line, quotas) {
  const spare = new Map(quotas);
  for (const [index,letter] of [...line].entries()) {
    if (letter === " ") continue;
    const count = spare.get(letter) ?? 0;
    if (count === 0) return index;
    spare.set(letter,count - 1);
  }
  return line.length;
}
