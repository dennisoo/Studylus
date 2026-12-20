function seamIndex(text) {
  for (let i = 1; i + 1 < text.length; i++) {
    if (text[i] === "|" && text.at(i - 1) === text.at(i + 1)) {
      return i;
    }
  }
  return -1;
}
