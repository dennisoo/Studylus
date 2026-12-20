function makeClamp(minVal, maxVal) {
  return (x) => Math.min(maxVal, Math.max(minVal, x));
}
