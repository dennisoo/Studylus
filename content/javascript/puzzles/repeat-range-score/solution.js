function rangeInk(start, end, width) {
  let total = 0;
  for (let index = start; index < end; index++) {
    total += ((index % width) + width) % width;
  }
  return total;
}
