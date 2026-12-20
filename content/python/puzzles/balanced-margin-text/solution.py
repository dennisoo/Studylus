def margin(text):
    spaces = best = 0
    for left in range(len(text) // 2):
        first, last = text[left], text[-left - 1]
        if first not in " \t" or last not in " \t":
            break
        spaces += (first == " ") - (last == " ")
        if spaces == 0:
            best = left + 1
    return text[best:len(text) - best]
