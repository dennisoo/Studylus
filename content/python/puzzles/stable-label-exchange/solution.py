def mix(labels, edits):
    result = list(labels)
    for left, right in zip(edits[::2], edits[1::2]):
        if left in result and right in result:
            i = result.index(left)
            j = result.index(right)
            result[i], result[j] = result[j], result[i]
    return result
