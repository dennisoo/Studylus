from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


def is_search_tree(root):
    if root is None:
        return True
    if root.left is not None and root.left.value >= root.value:
        return False
    if root.right is not None and root.right.value <= root.value:
        return False
    return is_search_tree(root.left) and is_search_tree(root.right)
