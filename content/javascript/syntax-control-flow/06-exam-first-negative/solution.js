function firstNegative(numbers) {
  for (const n of numbers) {
    if (n < 0) {
      return n;
    }
  }
  return null;
}
