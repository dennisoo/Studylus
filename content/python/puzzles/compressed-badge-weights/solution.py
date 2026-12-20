def total_badge_charge(badges):
    total = 0
    previous = None
    for badge in badges:
        band, remainder = divmod(badge, 3)
        if band != previous:
            total += band + remainder
        previous = band
    return total
