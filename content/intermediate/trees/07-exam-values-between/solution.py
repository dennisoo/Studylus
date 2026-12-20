from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


def values_between(root, low, high):
    if root is None:
        return []
    left = values_between(root.left, low, high) if low < root.value else []
    right = values_between(root.right, low, high) if root.value < high else []
    middle = [root.value] if low <= root.value <= high else []
    return left + middle + right
