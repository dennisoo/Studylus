function jam(initial, left, right) {
  const flags = initial.slice();
  for (let tick = 0; tick < Math.max(left.length, right.length); tick += 1) {
    const outcomes = new Map();
    for (const command of [left[tick], right[tick]]) {
      if (!command) continue;
      const [index, kind] = command;
      const choice = kind === "flip" ? !flags[index] : kind === "on";
      if (!outcomes.has(index)) outcomes.set(index, choice);
      else if (outcomes.get(index) !== choice) outcomes.set(index, flags[index]);
    }
    for (const [index, value] of outcomes) flags[index] = value;
  }
  return flags;
}
