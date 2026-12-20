function markSecondRise(line) {
  let last = "";
  let rises = 0;
  let result = "";
  for (const character of line) {
    if (character === " ") rises = 0;
    else if (last !== "" && last !== " " && character > last) {
      rises += 1;
      if (rises === 2) result += "^";
    }
    result += character;
    last = character;
  }
  return result;
}
