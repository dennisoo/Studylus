class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function contains(root, target) {
  if (root === null) {
    return false;
  }
  if (target === root.value) {
    return true;
  }
  if (target < root.value) {
    return contains(root.left, target);
  }
  return contains(root.right, target);
}
