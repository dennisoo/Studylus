function firstShelfPair(shelves) {
  const first = shelves.indexOf(0);
  const second = first < 0 ? -1 : shelves.indexOf(0,first + 1);
  const start = second + 1;
  for (let index = start; index + 1 < shelves.length; index += 1) {
    if (shelves[index] === shelves[index + 1]) return index - start;
  }
  return -1;
}
