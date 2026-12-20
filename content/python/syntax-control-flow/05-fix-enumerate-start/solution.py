def indexed_labels(items):
    result = []
    for index, item in enumerate(items):
        result.append(f"{index}: {item}")
    return result
