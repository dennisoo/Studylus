# Sorted by their end.
meetings = [[10, 11], [9, 12], [11, 13], [12, 14], [13, 15]]
free_from = 0
chosen = []
for start, end in meetings:
    if start >= free_from:
        chosen.append([start, end])
        free_from = end
print(chosen)
