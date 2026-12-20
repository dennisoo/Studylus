function signalCredit(changes) {
  let total = 0;
  for (let start = 0; start < changes.length;) {
    const sign = Math.sign(changes[start]);
    if (sign === 0) {
      start++;
      continue;
    }
    let end = start + 1;
    let peak = Math.abs(changes[start]);
    while (end < changes.length && Math.sign(changes[end]) === sign) {
      peak = Math.max(peak, Math.abs(changes[end++]));
    }
    const weight = start > 0 && changes[start - 1] === 0 ? 2 : 1;
    total += sign * peak * weight;
    start = end;
  }
  return total;
}
