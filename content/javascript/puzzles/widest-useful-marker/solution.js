function markerSide(levels, pivot, spans) {
  let best = 0;
  for (const span of spans) {
    if (span <= Math.abs(best) || pivot < span || pivot + span >= levels.length) continue;
    const left = levels[pivot - span] - levels[pivot];
    const right = levels[pivot + span] - levels[pivot];
    if (left * right < 0) best = left > 0 ? -span : span;
  }
  return best;
}
