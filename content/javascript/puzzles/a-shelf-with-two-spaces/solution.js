function shelfSlots(shelf, first, second, slack) {
  if (first + second + slack > shelf.length) return [];
  for (let a = 0; a + first <= shelf.length; a += 1) {
    if (shelf.slice(a,a + first).includes("#")) continue;
    for (let b = 0; b + second <= shelf.length; b += 1) {
      if (!(a + first <= b || b + second <= a) || shelf.slice(b,b + second).includes("#")) continue;
      let open = 0;
      let most = 0;
      for (let i = 0; i < shelf.length; i += 1) {
        const used = (i >= a && i < a + first) || (i >= b && i < b + second);
        open = shelf[i] === "#" || used ? 0 : open + 1;
        most = Math.max(most,open);
      }
      if (most >= slack) return [a,b];
    }
  }
  return [];
}
