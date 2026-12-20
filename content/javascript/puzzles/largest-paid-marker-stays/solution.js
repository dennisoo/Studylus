function sitOut(marks) {
  let last = -1;
  let high = 0;
  let start = 0;
  const removed = new Set();
  for (let index = 0; index <= marks.length; index += 1) {
    if (marks[index] === 0 || index === marks.length) {
      if (last >= start) removed.add(last);
      last = -1;
      high = 0;
      start = index + 1;
    } else if (marks[index] > 0 && marks[index] >= high) {
      last = index;
      high = marks[index];
    }
  }
  return marks.filter((value,index) => value === 0 || !removed.has(index));
}
