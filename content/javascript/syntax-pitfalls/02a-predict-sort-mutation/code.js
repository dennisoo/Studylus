const nums = [3, 1, 2];
const a = nums.toSorted((x, y) => x - y);
console.log(nums, a);
const b = nums.sort((x, y) => x - y);
console.log(nums, b === nums);
