def has_path(graph, start, goal):
    seen = set()

    def search(node):
        if node == goal:
            return True
        seen.add(node)
        for neighbor in graph[node]:
            if neighbor not in seen and search(neighbor):
                return True
        return False

    return search(start)
