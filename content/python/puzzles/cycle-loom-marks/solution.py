def weave(jumps, turns):
    size = len(jumps)
    first = {}
    totals = [0]
    position = 0
    while position not in first and len(totals) - 1 < turns:
        first[position] = len(totals) - 1
        peg = position % size
        mark = peg + 1 if position < size else 0
        totals.append(totals[-1] + mark)
        position = (position + jumps[peg]) % (2 * size)
    done = len(totals) - 1
    if done == turns:
        return totals[-1]
    start = first[position]
    copies, rest = divmod(turns - start, done - start)
    return copies * (totals[-1] - totals[start]) + totals[start + rest]
