function countWays(n) {
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;
  for (let step = 1; step <= n; step++) {
    for (const jump of [1, 2, 3]) {
      if (jump <= step) {
        ways[step] += ways[step - jump];
      }
    }
  }
  return ways[n];
}
