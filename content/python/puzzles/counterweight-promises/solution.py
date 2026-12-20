def counterweight_indices(weights):
    result = []
    for i, (left, right) in enumerate(zip(weights, weights[1:])):
        need = 5 - left - right
        candidates = [j for j, value in enumerate(weights)
                      if j not in (i, i + 1) and value >= need]
        result.append(min(candidates, default=-1) if need > 0 else -1)
    return result
