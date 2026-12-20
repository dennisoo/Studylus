function receiptDrops(orders, visits) {
  const drops = [];
  let ticket = 0;
  let carrying = false;
  let stamped = false;
  for (const [i, station] of visits.entries()) {
    if (station === 0) {
      if (stamped) {
        drops.push(i);
        ticket++;
        stamped = false;
      }
      carrying = ticket < orders.length;
    } else if (carrying && orders[ticket] === station) {
      stamped = true;
    }
  }
  return drops;
}
