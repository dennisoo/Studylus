function halveSteps(n) {
  let steps = 0;
  let current = n;
  while (current > 1) {
    current = Math.trunc(current / 2);
    steps += 1;
  }
  return steps;
}
