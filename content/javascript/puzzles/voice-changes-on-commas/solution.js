function commaVoices(line) {
  return line.split(",").map((field, index) =>
    index % 2 === 0 ? field.toUpperCase() : field.toLowerCase(),
  );
}
