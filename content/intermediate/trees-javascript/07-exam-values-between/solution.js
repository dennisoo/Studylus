class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function valuesBetween(root, low, high) {
  if (root === null) {
    return [];
  }
  const left = low < root.value ? valuesBetween(root.left, low, high) : [];
  const right = root.value < high ? valuesBetween(root.right, low, high) : [];
  const middle = low <= root.value && root.value <= high ? [root.value] : [];
  return [...left, ...middle, ...right];
}
