function slashCaps(text) {
  let pending = false;
  let out = "";
  for (const ch of text) {
    if (ch === "/") {
      pending = true;
    } else if (pending && /[A-Za-z]/.test(ch)) {
      out += ch.toUpperCase();
      pending = false;
      continue;
    }
    out += ch;
  }
  return out;
}
