def size(book):
    rows = []
    for row in book.split(";"):
        first = last = ""
        length = 0
        for symbol in row:
            if symbol.isupper():
                head, tail, count = rows[ord(symbol) - ord("A")]
            else:
                head, tail, count = symbol, symbol, 1
            if count:
                length += count - (head == last)
                first = first or head
                last = tail
        rows.append((first, last, length))
    return rows[-1][2]
