def indexed_labels(items):
    result = []
    for index, item in enumerate(items, 1):
        result.append(f"{index}: {item}")
    return result
