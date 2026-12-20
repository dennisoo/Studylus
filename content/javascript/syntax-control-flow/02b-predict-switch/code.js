function classify(code) {
  switch (code) {
    case "a":
    case "b":
      return "group-1";
    case "c":
      return "group-2";
    default:
      return "other";
  }
}
console.log(classify("b"));
console.log(classify("c"));
