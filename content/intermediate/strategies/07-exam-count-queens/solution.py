def count_queens(n):
    columns = []

    def safe(column):
        row = len(columns)
        for other_row, other in enumerate(columns):
            if other == column or abs(other - column) == row - other_row:
                return False
        return True

    def place():
        if len(columns) == n:
            return 1
        count = 0
        for column in range(n):
            if safe(column):
                columns.append(column)
                count += place()
                columns.pop()
        return count

    return place()
