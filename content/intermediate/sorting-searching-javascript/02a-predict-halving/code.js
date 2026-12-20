const numbers = [2, 5, 8, 12, 16, 23, 38];
const wanted = 16;
let low = 0;
let high = numbers.length - 1;
while (low <= high) {
  const middle = Math.floor((low + high) / 2);
  console.log(numbers[middle]);
  if (numbers[middle] === wanted) {
    break;
  }
  if (numbers[middle] < wanted) {
    low = middle + 1;
  } else {
    high = middle - 1;
  }
}
