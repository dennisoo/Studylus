function cabinet(size, events) {
  const history = Array.from({length: size}, () => []);
  const closed = new Set();
  events.forEach(([kind, writer, slotOrEdit], i) => {
    if (kind === "w") {
      history[slotOrEdit].push(i);
    } else {
      const earlier = events[slotOrEdit];
      if (slotOrEdit >= 0 && slotOrEdit < i && earlier[0] === "w"
          && earlier[1] === writer) {
        closed.add(slotOrEdit);
      }
    }
  });
  return history.map((row) => {
    for (let i = row.length - 1; i >= 0; i -= 1) {
      if (!closed.has(row[i])) return events[row[i]][3];
    }
    return 0;
  });
}
