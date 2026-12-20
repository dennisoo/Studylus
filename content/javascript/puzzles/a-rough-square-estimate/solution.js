function tileEstimateCount(first, last, top, bottom, margin) {
  const min = Math.floor(first * top / bottom);
  const max = Math.floor(last * top / bottom);
  const { ceil,min:minOf,max:maxOf } = Math;
  let count = 0;
  for (let side = Math.floor(Math.sqrt(min)); side * side < max; side += 1) {
    const low = side * side + margin;
    const high = (side + 1) ** 2 - margin;
    if (low <= high) {
      const start = maxOf(first,ceil(low * bottom / top));
      const end = minOf(last,ceil((high + 1) * bottom / top) - 1);
      if (start <= end) count += end - start + 1;
    }
  }
  return count;
}
