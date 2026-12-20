function releaseTime(jobs) {
  const memo = new Map();
  function search(i, first, second, before, leased) {
    if (i === jobs.length) {
      return Math.max(first, second);
    }
    const key = [i, first, second, before, leased].join(",");
    if (memo.has(key)) {
      return memo.get(key);
    }
    const [ready, work, usual] = jobs[i];
    function run(lane, duration, available, count, used) {
      const start = Math.max(ready, available, before, lane === 0 ? first : second);
      const finish = start + duration;
      return search(i + count, lane === 0 ? finish : first,
        lane === 1 ? finish : second, start, used);
    }
    let best = run(usual, work, ready, 1, leased);
    if (!leased) {
      best = Math.min(best, run(1 - usual, work, ready, 1, true));
    }
    const next = jobs[i + 1];
    if (next && next[2] === usual) {
      best = Math.min(best, run(usual, Math.max(work, next[1]), next[0], 2, leased));
    }
    memo.set(key, best);
    return best;
  }
  return search(0, 0, 0, 0, false);
}
