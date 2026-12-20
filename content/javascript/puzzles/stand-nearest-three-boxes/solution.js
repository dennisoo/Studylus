function medianPoint(points, targets) {
  let choice = null;
  let score = Infinity;
  for (const point of points) {
    const distances = targets.map(box => Math.abs(point - box)).sort((a, b) => a - b);
    const distance = distances[1];
    if (distance < score || (distance === score && point < choice)) {
      choice = point;
      score = distance;
    }
  }
  return choice;
}
