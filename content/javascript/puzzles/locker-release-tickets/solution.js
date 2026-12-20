function lockerTickets(scans) {
  const last = new Map();
  const inside = new Set();
  const occupied = new Set();
  const tickets = [];
  for (const badge of scans) {
    if (inside.has(badge)) {
      inside.delete(badge);
      occupied.delete(last.get(badge));
    } else {
      let locker = last.get(badge);
      if (locker === undefined || occupied.has(locker)) {
        locker = 1;
        while (occupied.has(locker)) locker++;
      }
      last.set(badge, locker);
      inside.add(badge);
      occupied.add(locker);
      tickets.push(locker);
    }
  }
  return tickets;
}
