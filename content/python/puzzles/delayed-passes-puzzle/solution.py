def min_starting_charge(changes, capacities):
    need_free = need_used = 0
    infinity = float('inf')
    for i in range(len(changes) - 1, -1, -1):
        change = changes[i]
        continue_free = max(0, need_free - change)
        continue_used = max(0, need_used - change)
        bypass = need_used if change < 0 else infinity
        need_free = min(continue_free, bypass)
        need_used = continue_used
        if need_free > capacities[i]:
            need_free = infinity
        if need_used > capacities[i]:
            need_used = infinity
    return int(need_free) if need_free < infinity else -1
