function nextMatching(readings, first, second, limit) {
  const [a,b] = first;
  const [c,d] = second;
  const { floor,ceil,min,max } = Math;
  return readings.map((start) => {
    const firstAt = floor(start * a / b);
    const secondAt = floor(start * c / d);
    let next = max(ceil((firstAt + 1) * b / a),ceil((secondAt + 1) * d / c));
    while (next <= limit) {
      const shownA = floor(next * a / b);
      const shownB = floor(next * c / d);
      if (shownA - firstAt === shownB - secondAt) return next;
      next = min(ceil((shownA + 1) * b / a),ceil((shownB + 1) * d / c));
    }
    return -1;
  });
}
