function elbowLights(shape, cell, turn, reach) {
  const moves = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  const hits = [cell.slice()];
  for (const angle of [turn, (turn + 1) % 4]) {
    const [dy, dx] = moves[angle];
    for (let distance = 1; distance <= reach; distance++) {
      const r = cell[0] + dy * distance;
      const c = cell[1] + dx * distance;
      if (r < 0 || r >= shape[0] || c < 0 || c >= shape[1]) break;
      hits.push([r, c]);
    }
  }
  return hits.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}
