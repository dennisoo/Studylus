def punctuation_warnings(text):
    result = []
    for i in range(len(text) - 1):
        if text[i] not in '.!?' or text[i + 1] in ' .!?':
            continue
        decimal = (text[i] == '.' and i > 0 and text[i - 1] in '0123456789'
                   and text[i + 1] in '0123456789')
        if not decimal:
            result.append(i)
    return result
