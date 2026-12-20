function handover(east, west, length) {
  for (let start = 0; start + length <= east.length; start++) {
    const end = start + length;
    let latest = east.indexOf("0", start);
    if (latest < 0 || latest >= end) latest = end - 1;
    const earliest = Math.max(start + 1, west.lastIndexOf("0", end - 1) + 1);
    if (earliest === latest) return [start, earliest];
  }
  return [];
}
