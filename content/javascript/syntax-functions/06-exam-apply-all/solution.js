function applyPipeline(value, fns) {
  let current = value;
  for (const fn of fns) {
    current = fn(current);
  }
  return current;
}
