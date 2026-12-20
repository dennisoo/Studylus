def bins_used(weights, bin_size):
    bins = 0
    free = 0
    for weight in weights:
        if weight == 0:
            continue
        if free == 0:
            bins += 1
            free = bin_size
        amount = abs(weight)
        if amount <= free:
            free -= amount
        elif weight < 0:
            leftover = amount - free
            if leftover > bin_size:
                return -1
            bins += 1
            free = bin_size - leftover
        else:
            if amount > bin_size:
                return -1
            bins += 1
            free = bin_size - amount
    return bins
