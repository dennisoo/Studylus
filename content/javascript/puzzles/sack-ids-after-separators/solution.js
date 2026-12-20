function sackIDs(tags) {
  const emitted = new Set();
  let seeking = false;
  for (const id of tags) {
    if (id < 0) seeking = true;
    else if (seeking && !emitted.has(id)) {
      emitted.add(id);
      seeking = false;
    }
  }
  return [...emitted];
}
