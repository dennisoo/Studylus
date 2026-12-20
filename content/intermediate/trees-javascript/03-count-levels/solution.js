class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function countLevels(root) {
  if (root === null) {
    return 0;
  }
  return 1 + Math.max(countLevels(root.left), countLevels(root.right));
}
