function intersection(left, right) {
  const rightSet = new Set(right);
  const seen = new Set();
  const out = [];
  for (const item of left) {
    if (rightSet.has(item) && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}
