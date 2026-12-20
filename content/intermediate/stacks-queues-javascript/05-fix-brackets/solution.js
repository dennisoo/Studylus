function isBalanced(text) {
  const pairs = new Map([[")", "("], ["]", "["]]);
  const waiting = [];
  for (const char of text) {
    if (char === "(" || char === "[") {
      waiting.push(char);
    } else if (pairs.has(char) && waiting.pop() !== pairs.get(char)) {
      return false;
    }
  }
  return waiting.length === 0;
}
