function allowRequests(timestamps, limit, windowSize) {
  const accepted = [];
  let head = 0;
  const result = [];
  for (const t of timestamps) {
    while (head < accepted.length && accepted[head] < t - windowSize + 1) {
      head += 1;
    }
    const activeCount = accepted.length - head;
    if (activeCount < limit) {
      accepted.push(t);
      result.push(true);
    } else {
      result.push(false);
    }
  }
  return result;
}
