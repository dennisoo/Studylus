graph = {
    "a": ["b", "c", "e"],
    "b": ["a", "d"],
    "c": ["a", "d"],
    "d": ["b", "c"],
    "e": ["a"],
}
seen = set()


def visit(node):
    seen.add(node)
    print(node)
    for neighbor in graph[node]:
        if neighbor not in seen:
            visit(neighbor)


visit("a")
