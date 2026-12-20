def size(book):
    rows = book.split(";")
    edges = {}
    local = []
    for i, row in enumerate(rows):
        parts = [edges[c] if c.isupper() else (c, c) for c in row]
        first = next((head for head, _ in parts if head), "")
        last = next((tail for _, tail in reversed(parts) if tail), "")
        edges[chr(65 + i)] = first, last
        active = [part for part in parts if part]
        joins = sum(left[1] == right[0] for left, right in zip(active, active[1:])
                    if right[0])
        local.append(sum(c.islower() for c in row) - joins)
    uses = [0] * len(rows)
    uses[-1] = 1
    for i in reversed(range(len(rows))):
        for c in rows[i]:
            if c.isupper():
                uses[ord(c) - 65] += uses[i]
    return sum(weight * count for weight, count in zip(local, uses))
