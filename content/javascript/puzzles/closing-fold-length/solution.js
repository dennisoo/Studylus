function foldMatches(ribbon) {
  const pieces = ribbon.split("/").filter(Boolean);
  return pieces.filter((piece, index) => index > 0 && piece.at(-1) === pieces[index - 1][0]).length;
}
