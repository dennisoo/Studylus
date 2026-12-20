function ratioSummary(a, b) {
  if (b === 0) {
    return "undefined";
  }
  return `${Math.trunc(a / b)} (rem ${a % b})`;
}
