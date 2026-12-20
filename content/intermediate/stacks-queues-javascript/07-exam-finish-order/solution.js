function finishOrder(jobs, limit) {
  const line = [...jobs];
  const finished = [];
  while (line.length > 0) {
    const [name, pages] = line.shift();
    if (pages > limit) {
      line.push([name, pages - limit]);
    } else {
      finished.push(name);
    }
  }
  return finished;
}
