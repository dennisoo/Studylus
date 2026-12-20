from collections import deque
from dataclasses import dataclass


@dataclass
class Node:
    value: int
    left: "Node | None" = None
    right: "Node | None" = None


def level_order(root):
    values = []
    waiting = deque([root])
    while waiting:
        node = waiting.popleft()
        if node is None:
            continue
        values.append(node.value)
        waiting.append(node.left)
        waiting.append(node.right)
    return values
