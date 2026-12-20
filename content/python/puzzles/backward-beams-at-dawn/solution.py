def beam_cell_counts(grid, queries):
    from bisect import bisect_left, bisect_right

    dots = [[j for j, value in enumerate(row) if value == '.'] for row in grid]
    marks = [[j for j, value in enumerate(row) if value == '#'] for row in grid]
    result = []
    for row, start, end in zip(queries[::3], queries[1::3], queries[2::3]):
        count = abs(end - start) + 1
        if start <= end:
            index = bisect_left(dots[row], start)
            if index < len(dots[row]):
                mark = bisect_right(marks[row], dots[row][index])
                if mark < len(marks[row]):
                    count = min(count, marks[row][mark] - start)
        else:
            index = bisect_right(dots[row], start) - 1
            if index >= 0:
                mark = bisect_left(marks[row], dots[row][index]) - 1
                if mark >= 0:
                    count = min(count, start - marks[row][mark])
        result.append(count)
    return result
