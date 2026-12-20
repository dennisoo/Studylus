function headAndTail(items) {
  if (items.length === 0) return null;
  const [head, ...tail] = items;
  return [head, tail];
}
