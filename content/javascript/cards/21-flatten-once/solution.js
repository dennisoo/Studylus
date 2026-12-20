function flattenOnce(nested) {
  const out = [];
  for (const group of nested) {
    for (const item of group) {
      out.push(item);
    }
  }
  return out;
}
