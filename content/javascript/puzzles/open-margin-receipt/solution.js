function openMargin(line) {
  if (!/[a-z]/.test(line)) return [0,0];
  let left = 0;
  let right = 0;
  while (line[left + 1] === " ") left += 1;
  while (line[line.length - right - 2] === " ") right += 1;
  const a = line.startsWith(".");
  const b = line.endsWith(".");
  return [a && (!b || left <= right) ? left : 0,b && (!a || right <= left) ? right : 0];
}
