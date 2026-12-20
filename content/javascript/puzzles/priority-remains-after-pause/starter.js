function serveLanes(lanes, events) {
  const tickets = new Map();
  const served = [];
  let index = 0;
  while (index < events.length) {
    const time = events[index][0];
    while (index < events.length && events[index][0] === time) {
      const [,kind,id,lane,life] = events[index];
      if (kind === 0) tickets.set(id, { lane, expires: time + life, order: index, paused: false });
      else if (tickets.has(id)) {
        const ticket = tickets.get(id);
        ticket.paused = kind === 1;
        if (kind === 2) ticket.order = index;
      }
      index += 1;
    }
    const best = Array(lanes).fill(null);
    for (const [id,ticket] of tickets) {
      if (ticket.expires <= time) tickets.delete(id);
      else if (!ticket.paused && (best[ticket.lane] === null ||
          ticket.order < tickets.get(best[ticket.lane]).order)) best[ticket.lane] = id;
    }
    for (const id of best) {
      if (id !== null) {
        served.push(id);
        tickets.delete(id);
      }
    }
  }
  return served;
}
