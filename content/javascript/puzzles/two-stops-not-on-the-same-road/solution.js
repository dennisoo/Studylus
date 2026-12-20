function distinctStops(stops) {
  for (const [i, [position, length, road]] of stops.entries()) {
    for (let j = i + 1; j < stops.length; j += 1) {
      const [nextPosition, nextLength, nextRoad] = stops[j];
      if (nextPosition !== position && nextRoad !== road && nextLength > length) {
        return [i, j];
      }
    }
  }
  return [];
}
