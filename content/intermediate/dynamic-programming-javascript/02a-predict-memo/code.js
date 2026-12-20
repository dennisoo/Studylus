const memo = new Map();

function ways(n) {
  if (n <= 1) return 1;
  if (memo.has(n)) {
    console.log("known", n);
    return memo.get(n);
  }
  console.log("calculate", n);
  memo.set(n, ways(n - 1) + ways(n - 2));
  return memo.get(n);
}

console.log(ways(5));
