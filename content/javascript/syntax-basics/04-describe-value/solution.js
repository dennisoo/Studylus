function describeValue(value) {
  if (value === null || value === undefined) {
    return "missing";
  }
  if (value === "") {
    return "empty";
  }
  if (value === 0) {
    return "zero";
  }
  return "ok";
}
