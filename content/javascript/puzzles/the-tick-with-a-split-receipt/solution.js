function splitReceipts(receipts, first, second) {
  const counts = [0,0];
  for (const receipt of receipts) {
    const a = receipt % first === 0;
    const b = receipt % second === 0;
    if (a && (!b || receipt / first <= receipt / second)) counts[0] += 1;
    else if (b) counts[1] += 1;
  }
  return counts;
}
