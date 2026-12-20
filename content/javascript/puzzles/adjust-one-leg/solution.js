function standChange(legs, changes) {
  return changes.findIndex(([leg, shift]) => {
    const after = [...legs];
    after[leg] += shift;
    const left = after[0] - after[2];
    const right = after[1] - after[3];
    return left > 0 && left === right;
  });
}
