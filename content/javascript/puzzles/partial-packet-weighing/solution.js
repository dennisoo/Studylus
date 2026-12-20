function packetMass(packets, first, second, check) {
  let total = 0;
  let kept = 0;
  let mass = 0;
  for (let i = 0; i < packets; i += 1) {
    const next = i % 2 === 0 ? first : second;
    total += next;
    if (total % check !== 0) {
      kept += 1;
      mass += next;
    }
  }
  return [kept,mass];
}
