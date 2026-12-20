function stencilStrip(left, right, misses) {
  function visit(prefix, leftNeeded, rightNeeded) {
    const i = prefix.length;
    const slots = left.length - i;
    if (leftNeeded < 0 || rightNeeded < 0) return "-";
    if (Math.max(leftNeeded, rightNeeded) > slots) return "-";
    if (slots === 0) return prefix;
    for (const digit of "01") {
      if (digit === "1" && prefix.endsWith("1")) continue;
      const cost = mark => Number(mark !== "." && mark !== digit);
      const found = visit(prefix + digit, leftNeeded - cost(left[i]),
                          rightNeeded - cost(right[i]));
      if (found !== "-") return found;
    }
    return "-";
  }
  return visit("", misses, misses);
}
