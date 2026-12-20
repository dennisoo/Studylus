def assign_vertex_labels(labels, side_sums):
    ordered = sorted(labels)
    available = set(ordered)
    result = []

    def search():
        next_index = len(result)
        if next_index == len(ordered):
            return not side_sums[-1] or result[-1] + result[0] == side_sums[-1]
        if next_index and side_sums[next_index - 1]:
            candidates = (side_sums[next_index - 1] - result[-1],)
        else:
            candidates = ordered
        for value in candidates:
            if value not in available:
                continue
            available.remove(value)
            result.append(value)
            if search():
                return True
            result.pop()
            available.add(value)
        return False

    return result if search() else []
