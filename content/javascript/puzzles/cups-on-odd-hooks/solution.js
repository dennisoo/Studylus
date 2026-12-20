function oddHooks(cups) {
  return cups.map((reading,index) =>
    index % 2 === 1 && cups[index - 1] < 0 && reading !== 0 ? -reading : reading,
  );
}
