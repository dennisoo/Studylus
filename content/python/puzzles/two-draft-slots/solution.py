def best_slot_pair(first_scores, second_scores, target):
    for i, left in enumerate(first_scores):
        for j in range(len(second_scores) - 1, -1, -1):
            if i != j and target <= left + second_scores[j] + abs(i - j) <= target + 2:
                return [i, j]
    return []
