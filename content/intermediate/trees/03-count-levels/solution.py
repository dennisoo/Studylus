from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


def count_levels(root):
    if root is None:
        return 0
    return 1 + max(count_levels(root.left), count_levels(root.right))
