def has_path(graph, start, goal):
    seen = set()

    def search(node):
        if node == goal:
            return True
        seen.add(node)
        for neighbor in graph[node]:
            if neighbor not in seen:
                return search(neighbor)
        return False

    return search(start)
