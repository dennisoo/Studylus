function checkSignFlags(numbers) {
  return {
    allPositive: numbers.every((n) => n > 0),
    hasZero: numbers.some((n) => n === 0)
  };
}
