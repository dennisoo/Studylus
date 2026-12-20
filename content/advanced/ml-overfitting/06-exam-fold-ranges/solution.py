def fold_ranges(count, folds):
    size, extra = divmod(count, folds)
    result = []
    start = 0
    for fold in range(folds):
        length = size + 1 if fold < extra else size
        result.append(list(range(start, start + length)))
        start += length
    return result
