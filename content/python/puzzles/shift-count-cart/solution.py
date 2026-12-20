def final_cart_loads(commands):
    loads = [0, 0, 0]
    for step, command in enumerate(commands):
        if command > 0:
            index = command - 1
            added = loads[index] + 2
            loads[index] = min(3, added)
            neighbor = (index + (-1 if step % 2 else 1)) % 3
            loads[neighbor] = min(3, loads[neighbor] + max(0, added - 3))
        elif command < 0:
            index = -command - 1
            loads[index] = max(0, loads[index] - 1)
    return loads
