function gaugeStop(entries, origin, limit, required) {
  const counts = new Map();
  for (const [, name] of entries) {
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  let mass = 0;
  let choice = -1;
  let distance = Infinity;
  for (let cut = 0; cut <= entries.length; cut += 1) {
    if (mass > limit) {
      break;
    }
    const difference = Math.abs(origin - cut);
    if (counts.size >= required && difference < distance) {
      choice = cut;
      distance = difference;
    }
    if (cut < entries.length) {
      const [weight, label] = entries[cut];
      mass += (cut + 1) * weight;
      const left = counts.get(label) - 1;
      if (left === 0) {
        counts.delete(label);
      } else {
        counts.set(label, left);
      }
    }
  }
  return choice;
}
