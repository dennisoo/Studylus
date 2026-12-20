graph = {
    "a": ["b", "c"],
    "b": ["a", "d"],
    "c": ["a", "d", "e"],
    "d": ["b", "c"],
    "e": ["c"],
}
seen = set()


def visit(node):
    seen.add(node)
    print(node)
    for neighbor in graph[node]:
        if neighbor not in seen:
            visit(neighbor)


visit("d")
