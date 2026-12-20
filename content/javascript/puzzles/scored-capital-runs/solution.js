function nameplate(text) {
  let best = "";
  for (const match of text.matchAll(/[A-Z]+/g)) {
    const block = match[0];
    if (block.length > best.length && new Set(block).size >= 2) {
      best = block;
    }
  }
  return best;
}
