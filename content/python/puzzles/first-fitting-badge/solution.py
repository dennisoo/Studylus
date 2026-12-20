from functools import cache


def lens(line):
    badges = line.split()
    if len(badges) < 2:
        return 0
    target, *others = badges
    width = len(target)
    impossible = width + 1

    @cache
    def least(i, needs):
        if not any(needs):
            return 0
        if i >= width:
            return impossible
        pairs = zip(needs, others)
        after = tuple(max(0, n - (tag[i] != target[i])) for n, tag in pairs)
        return min(least(i + 1, needs), 1 + least(i + 2, after))

    best = least(0, (2,) * len(others))
    return best if best <= width else -1
