from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


tree = Node(8, Node(3, Node(1), Node(6)), Node(10))
wanted = 6
node = tree
while node is not None:
    print("look at", node.value)
    if wanted == node.value:
        print("found it")
        break
    node = node.left if wanted < node.value else node.right
