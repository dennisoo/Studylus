function panelRanks(size, moves, watched) {
  const positions = new Map(watched.map((id) => [id,id]));
  for (const [from,to] of moves) {
    for (const [id,position] of positions) {
      if (position === from) positions.set(id,to);
      else if (from < position && position <= to) positions.set(id,position - 1);
      else if (to <= position && position < from) positions.set(id,position + 1);
    }
  }
  return size === 0 ? [] : watched.map((id) => positions.get(id));
}
