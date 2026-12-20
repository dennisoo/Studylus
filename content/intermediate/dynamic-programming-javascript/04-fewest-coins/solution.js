function fewestCoins(coins, amount) {
  const best = [0, ...new Array(amount).fill(Infinity)];
  for (let total = 1; total <= amount; total++) {
    for (const coin of coins) {
      if (coin <= total) {
        best[total] = Math.min(best[total], best[total - coin] + 1);
      }
    }
  }
  return best[amount] === Infinity ? null : best[amount];
}
