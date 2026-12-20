function bestSection(numbers) {
  if (numbers.length === 1) {
    return numbers[0];
  }
  const middle = Math.floor(numbers.length / 2);
  const left = bestSection(numbers.slice(0, middle));
  const right = bestSection(numbers.slice(middle));
  return Math.max(left, right);
}
