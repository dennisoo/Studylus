function flagPiles(left, right, actions) {
  const piles = [left.slice(),right.slice()];
  const emitted = [];
  for (const [kind,a,b] of actions) {
    if (kind === 1) {
      const first = piles[0].splice(0,a);
      const second = piles[1].splice(0,Math.min(b,first.length));
      piles[0] = second.concat(piles[0]);
      piles[1] = first.concat(piles[1]);
    } else {
      const group = piles[a].splice(0,b);
      if (kind === 0) piles[1 - a] = piles[1 - a].concat(group);
      else for (const flag of group) emitted.push(flag);
    }
  }
  return [emitted,...piles];
}
