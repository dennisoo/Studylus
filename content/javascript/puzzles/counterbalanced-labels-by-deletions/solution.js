function balancedTrim(labels) {
  const ones = [0];
  const duplicates = [[0],[0]];
  for (const [index,label] of labels.entries()) {
    ones.push(ones[index] + label);
    for (const bit of [0,1]) {
      duplicates[bit].push(duplicates[bit][index] + Number(label === bit && labels[index - 1] === bit));
    }
  }
  function canRemove(first, last, difference) {
    return (difference === 0 || difference === 1) &&
      duplicates[difference][last + 1] > duplicates[difference][first];
  }
  for (let width = labels.length - (labels.length + 1) % 2; width >= 3; width -= 2) {
    const half = (width - 1) / 2;
    for (let start = 0; start + width <= labels.length; start += 1) {
      const mid = start + half;
      const end = start + width;
      const left = ones[mid] - ones[start];
      const right = ones[end] - ones[mid + 1];
      if (canRemove(start + 1,mid,left + labels[mid] - right) ||
          canRemove(mid,end - 2,right + labels[mid] - left)) return width;
    }
  }
  return 0;
}
