function markedWords(line) {
  return [...line.matchAll(/!{2,}([A-Za-z]+)/g)].map((hit) => hit[1].toLowerCase());
}
