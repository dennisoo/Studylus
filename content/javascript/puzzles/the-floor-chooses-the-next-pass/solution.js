function floor(readings, start) {
  let level = start;
  let direction = 1;
  let reversals = 0;
  for (const reading of readings) {
    if (reading % 2 === level % 2 || level + direction < 0) {
      direction = -direction;
      reversals += 1;
    } else {
      level += direction;
    }
  }
  return [level, reversals];
}
