function thirdTagPath(roads, tags, start, end, wanted) {
  const sorted = roads.map((neighbors) => neighbors.slice().sort((a,b) => a - b));
  const queue = [[start,1 << start,[start],new Set([tags[start]])]];
  const seen = new Set([start * 4096 + (1 << start)]);
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const [here,mask,path,known] = queue[cursor];
    if (here === end) {
      if (known.size >= 3) return path;
      continue;
    }
    for (const next of sorted[here]) {
      const bit = 1 << next;
      if (mask & bit) continue;
      const label = tags[next];
      if (known.size === 2 && !known.has(label) && label !== wanted) continue;
      const updated = mask | bit;
      const state = next * 4096 + updated;
      if (!seen.has(state)) {
        const labels = new Set(known);
        labels.add(label);
        seen.add(state);
        queue.push([next,updated,[...path,next],labels]);
      }
    }
  }
  return [];
}
