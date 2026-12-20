function markerNeighbors(labels, changes, marked) {
  const pieces = labels.map((label,id) => [label,id]);
  for (const [left,right] of changes) {
    for (let a = left,b = right; a < b; a += 1,b -= 1) [pieces[a],pieces[b]] = [pieces[b],pieces[a]];
  }
  const pos = pieces.findIndex(([,id]) => id === marked);
  return [pos,pieces[pos - 1]?.[0] ?? null,pieces[pos + 1]?.[0] ?? null];
}
