def min_shelf_removal(labels):
    from itertools import groupby

    unique_labels = set(labels)
    for length in range(len(labels) + 1):
        for start in range(len(labels) - length + 1):
            rest = labels[:start] + labels[start + length:]
            if (set(rest) == unique_labels
                    and sum(1 for _ in groupby(rest)) == len(unique_labels)):
                return length
    return -1
