function lastN(items, n) {
  if (n <= 0) return [];
  return items.slice(-n);
}
