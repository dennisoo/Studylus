function echo(left, right, limit) {
  let a = 0;
  let b = 0;
  const seen = new Set();
  for (let tick = 0; tick <= limit; tick += 1) {
    if (left[a] === 0 && right[b] === 0) return tick;
    const state = a * right.length + b;
    if (seen.has(state)) return -1;
    seen.add(state);
    const nextA = (a + 1 + right[b]) % left.length;
    b = (b + 1 + left[a]) % right.length;
    a = nextA;
  }
  return -1;
}
