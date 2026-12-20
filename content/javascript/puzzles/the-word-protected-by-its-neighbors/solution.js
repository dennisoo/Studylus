function protectedWords(words, ranges) {
  const matching = [];
  for (let index = 1; index + 1 < words.length; index += 1) {
    const center = words[index];
    if (words[index - 1].startsWith(center) !== words[index + 1].startsWith(center)) matching.push([index,center.length]);
  }
  matching.sort((a,b) => b[1] - a[1]);
  const queries = ranges.map(([left,right,min],index) => [min,left + 1,right - 1,index]);
  queries.sort((a,b) => b[0] - a[0]);
  const tree = Array(words.length + 1).fill(0);
  function before(end) {
    let total = 0;
    for (let position = end; position > 0; position -= position & -position) total += tree[position];
    return total;
  }
  const answer = ranges.map(() => 0);
  let next = 0;
  for (const [minimum,left,right,id] of queries) {
    while (next < matching.length && matching[next][1] >= minimum) {
      for (let index = matching[next][0] + 1; index <= words.length; index += index & -index) tree[index] += 1;
      next += 1;
    }
    if (left <= right) answer[id] = before(right + 1) - before(left);
  }
  return answer;
}
