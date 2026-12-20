def move(row):
    def view(shelves, i):
        left = shelves[:i].replace('.', '')[-1:]
        right = shelves[i + 1:].replace('.', '')[:1]
        return left, right

    count = 0
    for i, label in enumerate(row):
        if label == '.':
            continue
        lifted = row[:i] + '.' + row[i + 1:]
        for j, slot in enumerate(row):
            if slot == '.' and view(lifted, i) == view(lifted, j):
                count += 1
    return count
