function noteLeader(votes) {
  const counts = new Map();
  let current = null;
  return votes.map(([label,change]) => {
    counts.set(label,(counts.get(label) ?? 0) + change);
    let leader = current;
    let best = counts.get(current) ?? 0;
    for (const [candidate,count] of counts) {
      if (count >= best) {
        leader = candidate;
        best = count;
      }
    }
    current = best > 0 ? leader : null;
    return current;
  });
}
