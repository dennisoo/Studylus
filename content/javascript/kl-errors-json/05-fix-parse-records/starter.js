function parseLines(lines) {
  const result = [];
  for (const line of lines) {
    result.push(JSON.parse(line));
  }
  return result;
}
