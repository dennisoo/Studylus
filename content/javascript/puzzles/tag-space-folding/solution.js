function foldLabelSpaces(text) {
  return text.replace(/"[^"]*"/g, region => region.replace(/ +/g, " "));
}
