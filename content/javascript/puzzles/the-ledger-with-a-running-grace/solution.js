function grace(tolls, legs, credit) {
  const size = tolls.length;
  const oneLap = tolls.reduce((sum, toll) => sum + toll, 0);
  let position = 0;
  let paid = 0;
  let spare = credit;
  for (const distance of legs) {
    const leftover = distance % size;
    let bill = Math.floor(distance / size) * oneLap;
    for (let i = 0; i < leftover; i += 1) bill += tolls[(position + i) % size];
    position = (position + leftover) % size;
    const used = Math.min(spare, bill);
    paid += bill - used;
    spare = distance >= size ? 0 : spare - used;
  }
  return [paid, spare];
}
