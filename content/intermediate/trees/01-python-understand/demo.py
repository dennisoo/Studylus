from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


def insert(node, value):
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = insert(node.left, value)
    elif value > node.value:
        node.right = insert(node.right, value)
    return node


def show(node):
    if node is None:
        return
    show(node.left)
    print(node.value)
    show(node.right)


root = None
for number in [5, 2, 9]:
    root = insert(root, number)
show(root)
