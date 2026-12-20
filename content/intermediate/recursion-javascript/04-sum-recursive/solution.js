function sumRecursive(numbers) {
  if (numbers.length === 0) {
    return 0;
  }
  return numbers[0] + sumRecursive(numbers.slice(1));
}
