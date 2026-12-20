function timedPhotos(delay, events) {
  const result = [];
  let due = -1;
  let scene = 0;
  for (const [time, value] of events) {
    if (due >= 0 && due <= time) {
      result.push(scene);
      due = -1;
    }
    if (value === -1) due = time + delay;
    else scene = value;
  }
  if (due >= 0) result.push(scene);
  return result;
}
