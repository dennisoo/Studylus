const numbers = [4, 3, 1, 2];
for (let end = numbers.length - 1; end > 0; end--) {
  for (let i = 0; i < end; i++) {
    if (numbers[i] > numbers[i + 1]) {
      [numbers[i], numbers[i + 1]] = [numbers[i + 1], numbers[i]];
    }
  }
  console.log(numbers.join(" "));
}
