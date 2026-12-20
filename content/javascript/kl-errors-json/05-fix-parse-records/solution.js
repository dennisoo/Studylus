function parseLines(lines) {
  const result = [];
  for (const line of lines) {
    try {
      result.push(JSON.parse(line));
    } catch (_err) {
      // skip invalid JSON line
    }
  }
  return result;
}
