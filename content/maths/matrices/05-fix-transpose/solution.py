def transpose(m):
    columns = len(m[0])
    result = []
    for j in range(columns):
        result.append([row[j] for row in m])
    return result
