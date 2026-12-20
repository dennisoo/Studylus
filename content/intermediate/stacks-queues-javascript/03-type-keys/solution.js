function typeKeys(keys) {
  const typed = [];
  for (const key of keys) {
    if (key !== "undo") {
      typed.push(key);
    } else if (typed.length > 0) {
      typed.pop();
    }
  }
  return typed.join("");
}
