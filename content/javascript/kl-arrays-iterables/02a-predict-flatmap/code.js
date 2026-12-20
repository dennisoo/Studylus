const items = [-2, 3, -1, 4];
const out = items.flatMap((n) => (n > 0 ? [n, n * 10] : []));
console.log(out);
