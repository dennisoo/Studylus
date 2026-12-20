from collections import deque

graph = {
    "a": ["b", "c"],
    "b": ["a", "d"],
    "c": ["a", "d", "e"],
    "d": ["b", "c"],
    "e": ["c"],
}
queue = deque(["d"])
seen = {"d"}
while queue:
    node = queue.popleft()
    print(node)
    for neighbor in graph[node]:
        if neighbor not in seen:
            seen.add(neighbor)
            queue.append(neighbor)
