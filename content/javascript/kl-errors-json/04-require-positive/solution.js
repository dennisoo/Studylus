function dividePositive(a, b) {
  if (b <= 0) {
    throw new Error("b must be positive");
  }
  return a / b;
}
