function evaluatePostfix(tokens) {
  const values = [];
  for (const token of tokens) {
    if (typeof token === "number") {
      values.push(token);
      continue;
    }
    const right = values.pop();
    const left = values.pop();
    if (token === "+") {
      values.push(left + right);
    } else if (token === "-") {
      values.push(left - right);
    } else {
      values.push(left * right);
    }
  }
  return values.pop();
}
