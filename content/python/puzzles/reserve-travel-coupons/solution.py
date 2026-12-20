def unclaimed_coupon_counts(commands):
    coupons = []
    result = []
    for now, command in enumerate(commands):
        coupons = [entry for entry in coupons if entry[0] > now]
        if command > 0:
            coupons.append((now + command, now, False))
        else:
            candidates = [
                (end, issue, idx)
                for idx, (end, issue, claimed) in enumerate(coupons)
                if claimed == (command == -1)
            ]
            if candidates:
                end, issue, idx = min(candidates)
                coupons[idx] = (end, issue, command == 0)
        result.append(sum(not claimed for _, _, claimed in coupons))
    return result
