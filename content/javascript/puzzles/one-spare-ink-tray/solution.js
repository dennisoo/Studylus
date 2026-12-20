function ink(stock, reserve, events) {
  let remaining = stock;
  let usable = true;
  let rejected = 0;
  for (const event of events) {
    if (event < 0) {
      remaining -= event;
      usable = true;
    } else if (event <= remaining) {
      remaining -= event;
    } else if (usable && event - remaining <= reserve) {
      remaining = 0;
      usable = false;
    } else {
      rejected += 1;
    }
  }
  return [remaining, rejected];
}
