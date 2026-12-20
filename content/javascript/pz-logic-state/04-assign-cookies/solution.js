function maxFulfilled(needs, sizes) {
  const sortedNeeds = [...needs].sort((a, b) => a - b);
  const sortedSizes = [...sizes].sort((a, b) => a - b);
  let i = 0;
  let j = 0;
  while (i < sortedNeeds.length && j < sortedSizes.length) {
    if (sortedSizes[j] >= sortedNeeds[i]) {
      i += 1;
    }
    j += 1;
  }
  return i;
}
