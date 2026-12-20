function parcel(events) {
  let weight = 0;
  let ticks = 0;
  let delivered = 0;
  for (const value of events) {
    if (value > 0 && (weight === 0 || value < weight)) {
      weight = value;
      ticks = 0;
    } else if (value === 0 && weight !== 0) {
      ticks += 1;
      if (ticks === 2) {
        delivered += 1;
        weight = 0;
      }
    }
  }
  return [delivered, weight];
}
