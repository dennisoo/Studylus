function countChar(text, target) {
  if (text === "") {
    return 0;
  }
  const head = text[0] === target ? 1 : 0;
  return head + countChar(text.slice(1), target);
}
