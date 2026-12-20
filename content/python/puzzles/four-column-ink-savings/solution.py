def widths(value):
    choices = {}
    for base in range(2, 13):
        if value % base == 0:
            continue
        quotient = value
        count = 0
        while quotient:
            quotient //= base
            count += 1
        choices[base] = count
    return choices


def min_total_digits(readings):
    if not readings:
        return -1
    costs = {(base, False): width for base, width in widths(readings[0]).items()}
    for reading in readings[1:]:
        next_costs = {}
        options = widths(reading)
        for (old, dropped), total in costs.items():
            for base, width in options.items():
                lower = base < old
                if lower and dropped:
                    continue
                key = (base, dropped or lower)
                candidate = total + width
                next_costs[key] = min(next_costs.get(key, candidate), candidate)
        costs = next_costs
    return min((cost for (_, dropped), cost in costs.items() if dropped), default=-1)
