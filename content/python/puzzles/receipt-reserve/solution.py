def remaining_slot_groups(orders, slots):
    held = sum(value % 4 != 0 for value in orders)
    return max(0, slots - held) // 4
