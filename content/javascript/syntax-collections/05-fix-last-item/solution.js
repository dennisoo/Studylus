function lastOrNull(items) {
  if (items.length === 0) {
    return null;
  }
  return items.at(-1);
}
