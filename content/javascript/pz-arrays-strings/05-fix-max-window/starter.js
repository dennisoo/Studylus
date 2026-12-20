function maxWindowSum(numbers, k) {
  if (k <= 0 || k > numbers.length) return null;
  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += numbers[i];
  }
  let best = windowSum;
  for (let i = k; i < numbers.length; i++) {
    windowSum = windowSum + numbers[i] - numbers[i - k + 1];
    if (windowSum > best) best = windowSum;
  }
  return best;
}
