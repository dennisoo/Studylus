function shelfAllowance(pairs, unit) {
  const extras = [0,0];
  for (const [left,right] of pairs) {
    const side = left >= right ? 0 : 1;
    const need = side === 0 ? left : right;
    extras[side] += (unit - need % unit) % unit;
  }
  return extras;
}
