function maxValid(values) {
  let best = null;
  for (const val of values) {
    if (typeof val === "number" && Number.isFinite(val)) {
      if (best === null || val > best) {
        best = val;
      }
    }
  }
  return best;
}
