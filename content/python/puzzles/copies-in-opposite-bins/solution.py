def first_shared_label_index(labels, bins):
    split = bins.index(0)
    shared = set(bins[:split]) & set(bins[split + 1:])
    return next((i for i, value in enumerate(labels) if value in shared), -1)
