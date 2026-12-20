function discardEnds(notes, required, banned) {
  const essential = new Set(required);
  const blocked = new Set(banned);
  const counts = new Map();
  let start = 0;
  let length = essential.size === 0 ? 0 : -1;
  for (const [end,note] of notes.entries()) {
    if (blocked.has(note)) {
      counts.clear();
      start = end + 1;
      continue;
    }
    if (essential.has(note)) {
      while (counts.has(note)) {
        counts.delete(notes[start]);
        start += 1;
      }
      counts.set(note,1);
    }
    if (counts.size === essential.size) length = Math.max(length,end - start + 1);
  }
  return length < 0 ? -1 : notes.length - length;
}
