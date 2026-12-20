function teaPots(size, life, orders) {
  let pots = 0;
  let lost = 0;
  let left = 0;
  let expires = 0;
  for (const [time, cups] of orders) {
    if (time >= expires) {
      lost += left;
      left = 0;
    }
    if (cups > left) {
      const added = Math.ceil((cups - left) / size);
      pots += added;
      left += added * size;
      expires = time + life;
    }
    left -= cups;
  }
  return [pots, lost, left];
}
