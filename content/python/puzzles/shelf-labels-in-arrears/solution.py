def merged_shelf_labels(first_shelf, second_shelf):
    i = j = 0
    turn = 0
    result = []
    while i < len(first_shelf) and j < len(second_shelf):
        if turn == 0 or first_shelf[i] == second_shelf[j]:
            result.append(first_shelf[i])
            i += 1
            turn = 1
        else:
            result.append(second_shelf[j])
            j += 1
            turn = 0
    return result + first_shelf[i:] + second_shelf[j:]
