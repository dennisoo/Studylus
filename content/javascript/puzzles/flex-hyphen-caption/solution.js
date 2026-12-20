function cutCost(label, target) {
  if (label === "") {
    return 0;
  }
  const groups = label.split("-");
  const memo = new Map();
  function best(start, previous) {
    if (start === groups.length) {
      return 0;
    }
    const key = start + ":" + previous;
    if (memo.has(key)) {
      return memo.get(key);
    }
    let piece = "";
    let value = Infinity;
    for (let end = start; end < groups.length; end++) {
      piece += groups[end];
      if (piece !== previous) {
        const cost = (piece.length - target) ** 2;
        value = Math.min(value, cost + best(end + 1, piece));
      }
    }
    memo.set(key, value);
    return value;
  }
  return best(0, "");
}
