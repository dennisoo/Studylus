function sumDigits(n) {
  if (n < 10) {
    return n;
  }
  const last = n % 10;
  const rest = sumDigits(Math.floor(n / 10));
  return rest + last;
}

console.log(sumDigits(472));
