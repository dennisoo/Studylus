function redReceipts(receipts) {
  let group = 0;
  const kept = [];
  for (const receipt of receipts) {
    if (receipt === 0) {
      group += 1;
      if (group === 1) break;
    } else if (receipt < 0) kept.push(receipt);
  }
  return kept;
}
