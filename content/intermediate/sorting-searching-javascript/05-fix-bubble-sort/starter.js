function sortNumbers(numbers) {
  const result = [...numbers];
  for (let i = 0; i < result.length - 1; i++) {
    if (result[i] > result[i + 1]) {
      [result[i], result[i + 1]] = [result[i + 1], result[i]];
    }
  }
  return result;
}
