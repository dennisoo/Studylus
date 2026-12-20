class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function show(node) {
  if (node === null) {
    return;
  }
  show(node.left);
  console.log(node.value);
  show(node.right);
}

show(new Node(5, new Node(2), new Node(9, new Node(7))));
