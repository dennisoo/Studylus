from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


def contains(root, target):
    if root is None:
        return False
    if target == root.value:
        return True
    if target < root.value:
        return contains(root.left, target)
    return contains(root.right, target)
