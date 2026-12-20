const numbers = [5, 2, 9, 1];
for (let i = 1; i < numbers.length; i++) {
  const current = numbers[i];
  let j = i - 1;
  while (j >= 0 && numbers[j] > current) {
    numbers[j + 1] = numbers[j];
    j--;
  }
  numbers[j + 1] = current;
}
console.log(numbers.join(" "));
