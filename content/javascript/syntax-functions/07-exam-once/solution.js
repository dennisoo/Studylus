function once(fn) {
  let called = false;
  let cached;
  return (...args) => {
    if (!called) {
      called = true;
      cached = fn(...args);
    }
    return cached;
  };
}
