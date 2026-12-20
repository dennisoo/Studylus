def matching_gap_positions(length, first_scale, second_scale, gap):
    from math import lcm

    span = lcm(first_scale, second_scale)
    lift = span // first_scale - span // second_scale
    count = 0
    for offset in range(min(length, span)):
        local_gap = offset // first_scale - offset // second_scale
        blocks, remainder = divmod(gap - local_gap, lift)
        if remainder == 0 and blocks >= 0 and offset + blocks * span < length:
            count += 1
    return count
