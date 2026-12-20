function dotEdges(line) {
  let start = 0;
  while (line[start] === ".") start += 1;
  let end = line.length;
  while (end > start && line[end - 1] === ".") end -= 1;
  return [start, line.length - end];
}
