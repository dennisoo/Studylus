function countTruthy(values) {
  let count = 0;
  for (const value of values) {
    if (value) {
      count += 1;
    }
  }
  return count;
}
