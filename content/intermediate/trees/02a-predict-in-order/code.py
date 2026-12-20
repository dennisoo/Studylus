from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


def show(node):
    if node is None:
        return
    show(node.left)
    print(node.value)
    show(node.right)


show(Node(5, Node(2), Node(9, Node(7))))
