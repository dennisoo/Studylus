const nums = [1, 2, 3, 4];
const kept = nums.filter((n) => n > 1);
const squared = kept.map((n) => n * n);
const total = squared.reduce((acc, n) => acc + n, 0);
console.log(kept, squared, total);
