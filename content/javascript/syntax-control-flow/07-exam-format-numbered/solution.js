function formatNumbered(items) {
  const result = [];
  for (const [index, item] of items.entries()) {
    result.push(`${index + 1}. ${item}`);
  }
  return result;
}
