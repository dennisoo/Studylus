function packRest(amount, first, second) {
  const cycle = first + second;
  const leftover = amount % cycle;
  return leftover >= first ? leftover - first : leftover;
}
