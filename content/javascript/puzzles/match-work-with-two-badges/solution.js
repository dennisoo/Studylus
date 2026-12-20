function assignBadges(spares, requests) {
  const used = new Set();
  return requests.map(([first,backup,minimum]) => {
    for (const wanted of [first,backup]) {
      const index = spares.findIndex(([badge,credit],id) => !used.has(id) && badge === wanted && credit >= minimum);
      if (index >= 0) {
        used.add(index);
        return index;
      }
    }
    return -1;
  });
}
