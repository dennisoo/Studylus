function firstRepeat(codes) {
  const seen = new Set();
  for (const code of codes) {
    seen.add(code);
    if (seen.has(code)) {
      return code;
    }
  }
  return null;
}
