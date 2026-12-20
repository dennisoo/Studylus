class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function isSearchTree(root, low = -Infinity, high = Infinity) {
  if (root === null) {
    return true;
  }
  if (root.value <= low || root.value >= high) {
    return false;
  }
  return isSearchTree(root.left, low, root.value) && isSearchTree(root.right, root.value, high);
}
