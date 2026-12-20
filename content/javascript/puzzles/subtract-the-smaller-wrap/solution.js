function markFare(size, from, to) {
  if (from === to) return [0,true];
  const forward = to > from ? to - from : size - from + to - 1;
  const backward = from > to ? from - to : from + size - to;
  return [Math.min(forward,backward),forward <= backward];
}
