def winning_bid_ids(commands):
    active = {}
    results = []
    for i, bid in enumerate(commands, 1):
        if bid < 0:
            active.pop(-bid, None)
        else:
            active[i] = bid
        winner = max(active, key=lambda bid_id: (active[bid_id], -bid_id), default=0)
        results.append(winner)
    return results
