def collapse_capital_lines(text):
    import re

    rows = text.split('/')
    for i, row in enumerate(rows):
        if row.lstrip()[:1].isupper():
            rows[i] = re.sub(r'(?<=[A-Za-z]) +(?=[A-Za-z])', ' ', row)
    return '/'.join(rows)
