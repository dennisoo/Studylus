function runningTotals(numbers) {
  const result = [];
  let sum = 0;
  for (const n of numbers) {
    sum += n;
    result.push(sum);
  }
  return result;
}
