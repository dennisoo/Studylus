function readNote(text) {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch !== "\\" || i + 1 === text.length) {
      out += ch;
      continue;
    }
    const next = text.at(++i);
    out += next === "~" ? " " : next === "\\" ? "\\" : ch + next;
  }
  return out;
}
