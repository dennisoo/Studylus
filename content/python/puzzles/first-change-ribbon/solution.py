def return_span(text):
    first = text[:1]
    for start, char in enumerate(text):
        if char != first:
            end = text.find(first, start + 1)
            return text[start:end] if end >= 0 else ""
    return ""
