function quietVowels(line) {
  let pending = false;
  let output = "";
  for (const letter of line) {
    if (letter === "^") {
      pending = !pending;
    } else if ("aeiouAEIOU".includes(letter)) {
      if (!pending) output += letter;
      pending = false;
    } else {
      output += letter;
    }
  }
  return output;
}
