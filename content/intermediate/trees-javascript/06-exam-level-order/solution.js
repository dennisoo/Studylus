class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function levelOrder(root) {
  const values = [];
  const waiting = [root];
  while (waiting.length > 0) {
    const node = waiting.shift();
    if (node === null) {
      continue;
    }
    values.push(node.value);
    waiting.push(node.left, node.right);
  }
  return values;
}
