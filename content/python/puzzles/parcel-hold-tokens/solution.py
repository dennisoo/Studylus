def collect(log):
    from collections import Counter

    old = Counter()
    got = []
    for minute in log.split("|"):
        new = Counter(c.lower() for c in minute if c.isupper())
        for c in minute:
            if c.islower() and old[c] and new[c]:
                got.append(c)
                old[c] -= 1
                new[c] -= 1
        old.update(new)
    return "".join(got)
