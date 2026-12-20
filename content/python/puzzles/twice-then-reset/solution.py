def spill(seed, cap, days):
    levels = [seed]
    grown = 2 * seed + 1
    while grown <= cap:
        levels.append(grown)
        grown = 2 * grown + 1
    cycles, offset = divmod(days, len(levels))
    return levels[offset], cycles * (grown - cap)
