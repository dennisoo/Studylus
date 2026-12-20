function exclusiveBreak(labels) {
  const future = new Map();
  for (const label of labels) future.set(label,(future.get(label) ?? 0) + 1);
  const seen = new Set();
  let best = -1;
  let gap = Infinity;
  for (let index = 0; index + 1 < labels.length; index += 1) {
    const label = labels[index];
    seen.add(label);
    const remaining = future.get(label) - 1;
    if (remaining > 0) future.set(label,remaining);
    else future.delete(label);
    const difference = Math.abs(seen.size - future.size);
    if (difference <= gap) {
      best = index + 1;
      gap = difference;
    }
  }
  return best;
}
