from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


node = Node(8, Node(3, Node(1), Node(6)), Node(10))
while node is not None and node.value != 7:
    print(node.value)
    node = node.left if node.value > 7 else node.right
print("not found" if node is None else "found")
