function spareMarkers(labels, anchor, prefix, low, high) {
  for (let i = 0; i < labels.length; i += 1) {
    if (labels[i] !== anchor) {
      continue;
    }
    const last = Math.min(labels.length - 1, i + high + 1);
    for (let j = i + low + 1; j <= last; j += 1) {
      if (labels[j].startsWith(prefix)) {
        return [i, j];
      }
    }
  }
  return [];
}
