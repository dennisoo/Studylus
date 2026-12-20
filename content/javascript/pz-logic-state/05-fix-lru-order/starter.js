function simulateStops(requests) {
  let distance = 0;
  let current = 0;
  for (const floor of requests) {
    current = 0;
    distance += Math.abs(floor - current);
    current = floor;
  }
  return distance;
}
