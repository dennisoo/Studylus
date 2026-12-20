function sameDisplay(low, high, first, second) {
  const [offsetA,scaleA] = first;
  const [offsetB,scaleB] = second;
  const floor = Math.floor;
  let total = 0;
  let value = low;
  while (value <= high) {
    const a = floor((value + offsetA) / scaleA);
    const b = floor((value + offsetB) / scaleB);
    const nextA = (a + 1) * scaleA - offsetA;
    const nextB = (b + 1) * scaleB - offsetB;
    const next = nextA < nextB ? nextA : nextB;
    if (a === b) total += (next < high + 1 ? next : high + 1) - value;
    value = next;
  }
  return total;
}
