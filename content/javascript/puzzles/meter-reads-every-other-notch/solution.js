function eligibleNotch(low, high, period) {
  for (let reading = low; reading <= high; reading += 1) {
    const quotient = Math.floor(reading / period);
    if (quotient % 2 !== reading % period % 2) {
      return reading;
    }
  }
  return -1;
}
