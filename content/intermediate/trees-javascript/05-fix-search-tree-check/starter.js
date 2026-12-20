class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function isSearchTree(root) {
  if (root === null) {
    return true;
  }
  if (root.left !== null && root.left.value >= root.value) {
    return false;
  }
  if (root.right !== null && root.right.value <= root.value) {
    return false;
  }
  return isSearchTree(root.left) && isSearchTree(root.right);
}
