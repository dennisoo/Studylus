function hollowPairs(line) {
  let count = 0;
  const vowels = "aeiou";
  for (let index = 0; index + 1 < line.length; index += 1) {
    if (line[index] === line[index + 1] && !vowels.includes(line[index]) &&
        (index === 0 || !vowels.includes(line[index - 1])) &&
        (index + 2 === line.length || !vowels.includes(line[index + 2]))) count += 1;
  }
  return count;
}
