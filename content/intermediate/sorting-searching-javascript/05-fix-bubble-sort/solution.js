function sortNumbers(numbers) {
  const result = [...numbers];
  for (let end = result.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++) {
      if (result[i] > result[i + 1]) {
        [result[i], result[i + 1]] = [result[i + 1], result[i]];
      }
    }
  }
  return result;
}
