function stampRuns(line) {
  const records = [];
  let index = 0;
  while (index < line.length) {
    if (line[index] < "0" || line[index] > "9") {
      index += 1;
      continue;
    }
    const start = index;
    let sum = 0;
    let greatest = -1;
    let last = index;
    while (line[index] >= "0" && line[index] <= "9") {
      const digit = Number(line[index]);
      sum += digit;
      if (digit >= greatest) {
        greatest = digit;
        last = index;
      }
      index += 1;
    }
    if (line[start - 1] !== ":") records.push([sum,last]);
  }
  return records;
}
