function cardFaces(cards) {
  const faces = [];
  for (const [i, mark] of cards.entries()) {
    faces.push(mark < 0 ? 9 - faces[i + mark] : mark);
  }
  return faces;
}
