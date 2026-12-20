function badHeader(lines) {
  return lines.findIndex(line => {
    let sum = 0;
    for (let i = line.length - 2; i >= 0; i--) {
      const weight = 1 + (line.length - 2 - i) % 3;
      sum += Number(line[i]) * weight;
    }
    return sum % 10 !== Number(line.at(-1));
  });
}
