function shortKey(note, other) {
  function bounds(reference) {
    let next = new Uint16Array(reference.length + 1);
    let current = new Uint16Array(reference.length + 1);
    const all = Array(note.length);
    for (let i = note.length - 1; i >= 0; i -= 1) {
      let largest = 0;
      let runner = 0;
      for (let j = reference.length - 1; j >= 0; j -= 1) {
        const match = note[i] === reference[j] ? next[j + 1] + 1 : 0;
        current[j] = match;
        if (match >= largest) {
          runner = largest;
          largest = match;
        } else if (match > runner) runner = match;
      }
      all[i] = [largest,runner];
      [current,next] = [next,current];
    }
    return all;
  }
  const ordinary = bounds(other);
  const backwards = bounds([...other].reverse().join(""));
  let best = "";
  for (const [index,[longest,duplicate]] of backwards.entries()) {
    const length = Math.max(ordinary[index][0],duplicate) + 1;
    if (length <= longest && (!best || length < best.length)) best = note.slice(index,index + length);
  }
  return best;
}
