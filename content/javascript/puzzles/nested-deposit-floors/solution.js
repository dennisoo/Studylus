function minDeposit(goal, first, second) {
  const [a, b] = first;
  const [c, d] = second;
  const middle = Math.ceil(goal * d / c);
  return Math.ceil(middle * b / a);
}
