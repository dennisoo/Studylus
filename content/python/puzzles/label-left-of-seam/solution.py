def rubs(rows, ink):
    return [
        ''.join(right for left, right in zip(row, row[1:]) if left == ink != right)
        for row in rows
    ]
