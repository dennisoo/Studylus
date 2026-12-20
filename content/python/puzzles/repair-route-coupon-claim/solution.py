def cheapest_coupon_route(routes):
    from heapq import heappop, heappush

    graph = {}
    for origin, dest, cost, color in zip(
            routes[::4], routes[1::4], routes[2::4], routes[3::4]):
        graph.setdefault(origin, []).append((dest, cost, color))
    queue = [(0, 0, -1, False)]
    done = set()
    while queue:
        price, site, previous, used = heappop(queue)
        state = (site, previous, used)
        if state in done:
            continue
        if site == 2:
            return price
        done.add(state)
        for end, cost, color in graph.get(site, ()):
            heappush(queue, (price + cost, end, color, used))
            if not used and previous >= 0 and previous != color:
                heappush(queue, (price + max(0, cost - 2), end, color, True))
    return -1
