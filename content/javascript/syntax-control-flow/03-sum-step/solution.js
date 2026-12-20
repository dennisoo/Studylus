function sumRangeStep(start, stop, step) {
  let total = 0;
  for (let n = start; n < stop; n += step) {
    total += n;
  }
  return total;
}
