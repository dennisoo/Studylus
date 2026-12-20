function lastRecords(labels) {
  const counts = new Map();
  const answer = new Map();
  let best = 0;
  for (const [index,label] of labels.entries()) {
    if (!answer.has(label)) answer.set(label,-1);
    const count = (counts.get(label) ?? 0) + 1;
    counts.set(label,count);
    if (count > best) {
      best = count;
      answer.set(label,index);
    }
  }
  return [...answer];
}
