function notes(initial, events) {
  const flags = initial.slice();
  const touched = new Set();
  for (const event of events) {
    if (event === -2) {
      flags.fill(false);
      touched.clear();
    } else if (event === -1) {
      for (const index of touched) flags[index] = false;
      touched.clear();
    } else {
      flags[event] = !flags[event];
      touched.add(event);
    }
  }
  return flags;
}
