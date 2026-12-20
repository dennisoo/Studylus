function draftFields(draft) {
  const fields = [""];
  let odd = false;
  for (const character of draft) {
    if (character === "," && odd) {
      fields.push("");
      odd = false;
    } else {
      fields[fields.length - 1] += character;
      if (character === "*") odd = !odd;
    }
  }
  return fields;
}
