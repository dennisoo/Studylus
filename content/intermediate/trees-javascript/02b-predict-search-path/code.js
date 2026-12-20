class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

let node = new Node(8, new Node(3, new Node(1), new Node(6)), new Node(10));
while (node !== null && node.value !== 7) {
  console.log(node.value);
  node = node.value > 7 ? node.left : node.right;
}
console.log(node === null ? "not found" : "found");
