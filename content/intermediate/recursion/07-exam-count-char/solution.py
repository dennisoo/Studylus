def count_char(text, target):
    if not text:
        return 0
    head = 1 if text[0] == target else 0
    return head + count_char(text[1:], target)
