function commaVoices(line) {
  return line.split(",").filter(Boolean).map((field, index) =>
    index % 2 === 0 ? field.toUpperCase() : field.toLowerCase(),
  );
}
