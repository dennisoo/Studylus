function makeMultiplier(factor) {
  return (n) => n * factor;
}

const double = makeMultiplier(2);
const result = double(5);
console.log(result);
