const costs = [2, 7, 3, 1, 4];
const best = new Array(5).fill(0);
best[0] = costs[0];
best[1] = costs[1];
for (let i = 2; i < 5; i++) {
  best[i] = costs[i] + Math.min(best[i - 1], best[i - 2]);
}
for (const value of best) {
  console.log(value);
}
