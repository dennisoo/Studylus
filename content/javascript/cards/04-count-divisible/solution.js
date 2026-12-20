function countDivisible(numbers, k) {
  let count = 0;
  for (const n of numbers) {
    if (n % k === 0) count += 1;
  }
  return count;
}
