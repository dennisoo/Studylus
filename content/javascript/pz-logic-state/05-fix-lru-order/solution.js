function simulateStops(requests) {
  let distance = 0;
  let current = 0;
  for (const floor of requests) {
    distance += Math.abs(floor - current);
    current = floor;
  }
  return distance;
}
