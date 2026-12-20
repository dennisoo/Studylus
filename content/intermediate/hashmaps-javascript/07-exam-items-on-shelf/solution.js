function itemsOnShelf(moves, shelf) {
  const lastShelf = new Map();
  for (const [item, where] of moves) {
    lastShelf.set(item, where);
  }
  let count = 0;
  for (const where of lastShelf.values()) {
    if (where === shelf) {
      count += 1;
    }
  }
  return count;
}
