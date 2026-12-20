## A node is a small class

Python has no built-in tree type. A small class with a value and two links is enough. `@dataclass` writes the `__init__` method for you, so `Node(3)` creates a node without children:

```python
from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


tree = Node(5, Node(2), Node(9))
print(tree.value, tree.left.value, tree.right.value)
print(tree.left.left)
```

Output:

```text
5 2 9
None
```

```figure
{"type":"tree","alt":"A tree with root 5, left child 2 and right child 9.","trees":[{"root":[5,2,9],"labels":{"2":"left","5":"tree","9":"right"}}]}
```

`None` stands for "no child here", and also for a completely empty tree.

## Recursion: check for None first

Nearly every tree function has the same shape. Handle the empty tree, then use the results of both subtrees:

```python
from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


def total(node):
    if node is None:
        return 0
    return node.value + total(node.left) + total(node.right)


print(total(Node(5, Node(2), Node(9))))
```

Output:

```text
16
```

Checking `node is None` at the top means you do not have to check each child before the call. If you forget it, `node.value` raises `AttributeError` as soon as the recursion walks past a leaf.

## Sorted order for free

In a search tree, visiting left subtree, node, right subtree gives the values in sorted order. This is called an **in-order** walk. The step-by-step example after this text builds a search tree by inserting values and then walks through it.

## What to use in everyday code

To look up values by key, a `dict` is usually the better choice. Trees are worth it when the data branches by itself, such as folders, menus or nested comments, or when you need values in sorted order while the data keeps changing.
