def seam(text):
    left = ""
    position = 0
    for right in text.split("/"):
        if position:
            if left and left[:-1] == left[-1] + right:
                return position - 1
            if right and left + right[0] == right[1:]:
                return position - 1
        position += len(right) + 1
        left = right
    return -1
