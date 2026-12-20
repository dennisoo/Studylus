function packetMass(packets, first, second, check) {
  let total = 0;
  let kept = 0;
  let mass = 0;
  for (let i = 0; i < packets; i += 1) {
    const next = i % 2 === 0 ? first : second;
    if ((total + next) % check !== 0) {
      total += next;
      kept += 1;
      mass += next;
    }
  }
  return [kept,mass];
}
