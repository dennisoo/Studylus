function turnedSlots(size, strips) {
  const flips = Array(size + 1).fill(0);
  const centers = Array(size).fill(0);
  for (const [left, right] of strips) {
    flips[left]++;
    flips[right + 1]--;
    if ((left + right) % 2 === 0) {
      centers[(left + right) / 2]++;
    }
  }
  const answer = [];
  let active = 0;
  for (let i = 0; i < size; i++) {
    active += flips[i];
    if ((active - centers[i]) % 2 === 1) {
      answer.push(i);
    }
  }
  return answer;
}
