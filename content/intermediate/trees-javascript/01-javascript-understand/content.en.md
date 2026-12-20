## A node is a small class

JavaScript has no built-in tree type. A small class with a value and two links is enough. The default values make `new Node(3)` a node without children:

```js
class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

const tree = new Node(5, new Node(2), new Node(9));
console.log(tree.value, tree.left.value, tree.right.value);
console.log(tree.left.left);
```

Output:

```text
5 2 9
null
```

```figure
{"type":"tree","alt":"A tree with root 5, left child 2 and right child 9.","trees":[{"root":[5,2,9],"labels":{"2":"left","5":"tree","9":"right"}}]}
```

`null` stands for "no child here", and also for a completely empty tree.

## Recursion: check for null first

Nearly every tree function has the same shape. Handle the empty tree, then use the results of both subtrees:

```js
class Node {
  constructor(value, left = null, right = null) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

function total(node) {
  if (node === null) {
    return 0;
  }
  return node.value + total(node.left) + total(node.right);
}

console.log(total(new Node(5, new Node(2), new Node(9))));
```

Output:

```text
16
```

Checking `node === null` at the top means you do not have to check each child before the call. If you forget it, reading `node.value` throws a `TypeError` as soon as the recursion walks past a leaf.

## null is not undefined

A property that was never set is `undefined`, and `undefined === null` is `false`. So always set missing children to `null`, as the class does. Then one check with `=== null` is enough.

## Sorted order for free

In a search tree, visiting left subtree, node, right subtree gives the values in sorted order. This is called an **in-order** walk. The step-by-step example after this text builds a search tree by inserting values and then walks through it.

## What to use in everyday code

To look up values by key, a `Map` is usually the better choice. Trees are worth it when the data branches by itself, such as folders, menus or the elements of a web page, or when you need values in sorted order while the data keeps changing.
