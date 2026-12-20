function cleanSeam(cards, seams) {
  for (const seam of seams) {
    if (cards.some(([left,right]) => left < seam && seam < right)) continue;
    if (cards.some(([left]) => left === seam) && cards.some(([,right]) => right === seam)) return seam;
  }
  return -1;
}
