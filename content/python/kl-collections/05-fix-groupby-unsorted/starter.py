from itertools import groupby


def combine_by_tag(records):
    result = {}
    for tag, group in groupby(records, key=lambda item: item[0]):
        result[tag] = [value for _, value in group]
    return result
