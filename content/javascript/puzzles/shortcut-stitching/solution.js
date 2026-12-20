function starSplices(label, strips) {
  let count = 0;
  for (let i = 0; i < strips.length; i++) {
    if (!label.startsWith(strips[i])) continue;
    for (let j = 0; j < strips.length; j++) {
      if (i === j || !label.endsWith(strips[j])) continue;
      const start = label.length - strips[j].length;
      const shared = label.slice(start, strips[i].length);
      if (shared.split("*").length === 2) count++;
    }
  }
  return count;
}
