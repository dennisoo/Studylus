function deskOrder(duration, price, needs) {
  const started = new Set();
  const finished = new Set();
  const running = new Map();
  const result = [];
  let time = 0;
  while (true) {
    for (const [job,end] of running) {
      if (end === time) {
        running.delete(job);
        finished.add(job);
      }
    }
    while (running.size < 2) {
      let best = -1;
      for (const [job,required] of needs.entries()) {
        if (!started.has(job) && required.every((id) => finished.has(id)) &&
          (best < 0 || price[job] < price[best])) best = job;
      }
      if (best < 0) break;
      started.add(best);
      running.set(best,time + duration[best]);
      result.push(best);
    }
    if (!running.size) break;
    time = Math.min(...running.values());
  }
  return result;
}
