function bellStations(stations, events) {
  const opened = Array(stations).fill(true);
  let start = 0;
  const heard = [];
  for (const [kind,id] of events) {
    if (kind < 2) {
      opened[id] = kind === 0;
      continue;
    }
    let winner = -1;
    for (let offset = 0; offset < stations; offset += 1) {
      const candidate = (start + offset) % stations;
      if (opened[candidate]) {
        winner = candidate;
        start = (winner + 1) % stations;
        break;
      }
    }
    heard.push(winner);
  }
  return heard;
}
