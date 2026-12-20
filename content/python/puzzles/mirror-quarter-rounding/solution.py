def rounding_band(label):
    if label % 4:
        return []
    if label > 0:
        return [label - 2, label + 1]
    if label < 0:
        return [label - 1, label + 2]
    return [-1, 1]
