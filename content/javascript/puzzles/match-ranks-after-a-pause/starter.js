function finishAfterPause(jobs, days, loss) {
  if (!jobs.length) return 0;
  const full = (1 << jobs.length) - 1;
  let before = new Set([0]);
  let after = new Set();
  for (const [day,capacity] of days.entries()) {
    const nextBefore = new Set();
    const nextAfter = new Set([...after,...before]);
    for (const [states,available,output] of [[before,capacity - loss,nextBefore],[after,capacity,nextAfter]]) {
      for (const mask of states) {
        for (const [index,size] of jobs.entries()) {
          const bit = 1 << index;
          if (!(mask & bit) && size <= available) output.add(mask | bit);
        }
      }
    }
    if (nextBefore.has(full) || nextAfter.has(full)) return day + 1;
    before = nextBefore;
    after = nextAfter;
  }
  return -1;
}
