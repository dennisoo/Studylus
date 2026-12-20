def audit_tag_gaps(tags):
    previous = {}
    distances = []
    for i, tag in enumerate(tags):
        if tag in previous and i - previous[tag] > 1:
            distances.append(i - previous[tag])
        previous[tag] = i
    return distances
