function exchangeWord(zero, one, steps) {
  const memo = new Map();
  function suffix(a, b, left, used) {
    if (a === b || used > 1) return "-";
    if (left === 0) return a === 1 && b === 0 && used === 1 ? "" : "-";
    const key = [a, b, left, used].join(":");
    if (memo.has(key)) return memo.get(key);
    let result = "-";
    for (const [digit, map] of [["0", zero], ["1", one]]) {
      const x = map[a];
      const y = map[b];
      const tail = suffix(x, y, left - 1, used + Number(x === b && y === a));
      if (tail !== "-") {
        result = digit + tail;
        break;
      }
    }
    memo.set(key, result);
    return result;
  }
  return suffix(0, 1, steps, 0);
}
