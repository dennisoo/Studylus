function counterCrossing(limit, first, second, reset) {
  let a = 0;
  let b = 0;
  for (let tick = 1; tick <= limit; tick += 1) {
    if (tick % reset === 0) {
      a = 0;
      b = 0;
    }
    if (tick % first[0] === 0) a += first[1];
    if (tick % second[0] === 0) b += second[1];
    if (a > b) return tick;
  }
  return -1;
}
