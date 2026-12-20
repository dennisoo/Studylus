function notchPositions(cycle, position, width, offsets) {
  return offsets.map(offset => {
    const raw = position + offset;
    const shift = Math.floor(raw / width);
    return [cycle + shift, raw - shift * width];
  });
}
