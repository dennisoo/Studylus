const nums = [10, 2, 1];
const stringOrder = nums.toSorted();
const numericOrder = nums.toSorted((a, b) => a - b);
const badNumber = Number.isNaN(Number("abc"));
console.log(stringOrder, numericOrder, badNumber);
