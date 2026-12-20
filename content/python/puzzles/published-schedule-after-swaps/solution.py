def seat_zero_history(commands):
    identity = tuple(range(6))
    base = 1 << len(commands).bit_length()
    tree = [identity] * (2 * base)
    activated = [False] * len(commands)
    output = []
    for i, command in enumerate(commands):
        target = i if command >= 0 else -command - 1
        if 0 <= target <= i and commands[target] >= 0:
            activated[target] = not activated[target]
            leaf = list(identity)
            if activated[target]:
                left_seat, right_seat = divmod(commands[target], 10)
                leaf[left_seat], leaf[right_seat] = leaf[right_seat], leaf[left_seat]
            pos = base + target
            tree[pos] = tuple(leaf)
            while pos > 1:
                pos //= 2
                first, second = tree[2 * pos], tree[2 * pos + 1]
                tree[pos] = tuple(first[seat] for seat in second)
        output.append(str(tree[1][0]))
    return ''.join(output)
