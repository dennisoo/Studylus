function power(base, exponent) {
  console.log(exponent);
  if (exponent === 0) {
    return 1;
  }
  const half = power(base, Math.floor(exponent / 2));
  if (exponent % 2 === 0) {
    return half * half;
  }
  return half * half * base;
}

console.log(power(2, 10));
