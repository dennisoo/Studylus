function ringCount(time, first, pause) {
  let gap = first;
  let elapsed = 0;
  let rings = 0;
  while (elapsed + gap <= time) {
    elapsed += gap;
    rings++;
    gap = 2 * gap + pause;
  }
  return rings;
}
