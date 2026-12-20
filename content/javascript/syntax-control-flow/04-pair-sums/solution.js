function pairSums(left, right) {
  const limit = Math.min(left.length, right.length);
  const result = [];
  for (let i = 0; i < limit; i++) {
    result.push(left[i] + right[i]);
  }
  return result;
}
