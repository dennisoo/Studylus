def amend(text):
    receipts = {}
    fields = None
    for line in text.split('\n'):
        if len(line) == 2 and line[0] == '#' and 'A' <= line[1] <= 'Z':
            fields = receipts.setdefault(line[1], {})
        elif fields is not None and line[:2] in {'x=', 'y='}:
            value = line[2:]
            if all('a' <= ch <= 'z' or '0' <= ch <= '9' for ch in value):
                fields[line[0]] = value
    return ';'.join(
        name + ':' + ','.join(key + '=' + value for key, value in fields.items())
        for name, fields in receipts.items()
    )
