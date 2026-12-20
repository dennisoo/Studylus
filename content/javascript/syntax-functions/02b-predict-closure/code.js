function makeCounter(start) {
  let count = start;
  return () => {
    count += 1;
    return count;
  };
}
const a = makeCounter(0);
const b = makeCounter(10);
console.log(a(), a(), b());
