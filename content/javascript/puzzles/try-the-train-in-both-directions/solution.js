function trainStart(stops, demand) {
  const n = stops.length;
  function serves(start, step) {
    let next = 0;
    for (let visit = 0; visit < n && next < demand.length; visit += 1) {
      const i = (start + step * visit + n) % n;
      if (stops[i] === demand[next]) {
        next += 1;
      }
    }
    return next === demand.length;
  }
  for (let i = 0; i < n; i += 1) {
    const forward = serves(i, 1);
    const backward = serves(i, -1);
    if (forward !== backward) {
      return [i, forward ? 1 : -1];
    }
  }
  return [];
}
