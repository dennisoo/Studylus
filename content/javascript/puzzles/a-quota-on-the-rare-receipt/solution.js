function rareReceipts(low, high, quota) {
  function until(bound) {
    if (bound < 0) {
      return 0;
    }
    const digits = String(bound).split("").map(Number);
    const memo = new Map();
    function visit(i, sum, first, last, tight) {
      if (sum > quota) {
        return 0;
      }
      if (i === digits.length) {
        return sum === quota && first === last ? 1 : 0;
      }
      const key = [i, sum, first, last, tight].join(",");
      if (memo.has(key)) {
        return memo.get(key);
      }
      let total = 0;
      const limit = tight ? digits[i] : 9;
      for (let digit = 0; digit <= limit; digit += 1) {
        const leading = first < 0 && digit === 0;
        const fixed = first < 0 && !leading ? digit : first;
        total += visit(i + 1, sum + digit, fixed, leading ? -1 : digit,
          tight && digit === limit);
      }
      memo.set(key, total);
      return total;
    }
    return visit(0, 0, -1, -1, true);
  }
  return until(high) - until(low - 1);
}
