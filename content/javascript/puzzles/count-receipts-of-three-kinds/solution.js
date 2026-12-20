function receiptStreaks(receipts, periods) {
  const totals = [0,0,0];
  let previous = -1;
  for (const receipt of receipts) {
    const matches = periods.flatMap((p,index) => receipt % p === 0 ? [index] : []);
    const current = matches.length === 1 ? matches[0] : -1;
    if (current >= 0 && current !== previous) totals[current] += 1;
    previous = current;
  }
  return totals;
}
