function ventSlot(parts, slot) {
  return parts.findIndex(([width, depth, height]) =>
    height <= slot[2] &&
    ((width < slot[0] && depth <= slot[1]) ||
     (depth < slot[0] && width <= slot[1])));
}
