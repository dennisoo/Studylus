function stillInside(scans) {
  const inside = new Set();
  for (const name of scans) {
    if (inside.has(name)) {
      inside.delete(name);
    } else {
      inside.add(name);
    }
  }
  return [...inside].sort();
}
