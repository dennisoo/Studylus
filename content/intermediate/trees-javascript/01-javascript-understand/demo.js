class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function insert(node, value) {
  if (node === null) {
    return new Node(value);
  }
  if (value < node.value) {
    node.left = insert(node.left, value);
  } else if (value > node.value) {
    node.right = insert(node.right, value);
  }
  return node;
}

function show(node) {
  if (node === null) {
    return;
  }
  show(node.left);
  console.log(node.value);
  show(node.right);
}

let root = null;
for (const number of [5, 2, 9]) {
  root = insert(root, number);
}
show(root);
