def ink_gap(text, mark):
    last = text.rfind(mark)
    if last == -1:
        return -1
    previous = text.rfind(mark, 0, last)
    return last - previous - 1 if previous >= 0 else -1
