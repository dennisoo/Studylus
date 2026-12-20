function firstRepeat(codes) {
  const seen = new Set();
  for (const code of codes) {
    if (seen.has(code)) {
      return code;
    }
    seen.add(code);
  }
  return null;
}
