from itertools import groupby


def combine_by_tag(records):
    result = {}
    ordered = sorted(records, key=lambda item: item[0])
    for tag, group in groupby(ordered, key=lambda item: item[0]):
        result[tag] = [value for _, value in group]
    return result
