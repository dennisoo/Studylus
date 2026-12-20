function encodeRuns(text) {
  if (text.length === 0) return "";
  let out = "";
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    count += 1;
    if (i + 1 === text.length || text[i] !== text[i + 1]) {
      out += text[i] + count;
      count = 0;
    }
  }
  return out;
}
