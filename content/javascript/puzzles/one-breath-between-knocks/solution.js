function heardKnocks(knocks) {
  let output = "";
  let previous = ".";
  let take = true;
  for (const letter of knocks) {
    if (letter !== previous) take = true;
    if (letter !== "." && take) output += letter;
    take = !take;
    previous = letter;
  }
  return output;
}
