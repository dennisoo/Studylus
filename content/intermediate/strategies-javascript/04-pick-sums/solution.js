function pickSums(numbers, target) {
  const results = [];
  const picked = [];

  function choose(position, sum) {
    if (position === numbers.length) {
      if (sum === target) {
        results.push([...picked]);
      }
      return;
    }
    picked.push(numbers[position]);
    choose(position + 1, sum + numbers[position]);
    picked.pop();
    choose(position + 1, sum);
  }

  choose(0, 0);
  return results;
}
