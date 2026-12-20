function mostFrequent(items) {
  if (items.length === 0) return null;
  const counts = new Map();
  for (const item of items) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }
  let bestItem = items[0];
  let bestCount = 0;
  for (const [item, count] of counts) {
    if (count > bestCount) {
      bestCount = count;
      bestItem = item;
    }
  }
  return bestItem;
}
