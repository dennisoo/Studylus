from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


def is_search_tree(root, low=float("-inf"), high=float("inf")):
    if root is None:
        return True
    if not low < root.value < high:
        return False
    return is_search_tree(root.left, low, root.value) and is_search_tree(root.right, root.value, high)
