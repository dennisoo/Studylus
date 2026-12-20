def min_pauses(tape, cap):
    possible = {0: 0}
    for symbol in tape:
        updated = {}

        def add(depth, price):
            updated[depth] = min(price, updated.get(depth, price))

        for depth, price in possible.items():
            if symbol == '[':
                add(depth, price)
                if depth < cap:
                    add(depth + 1, price + 1)
            elif symbol == ']':
                add(depth, price)
                if depth:
                    add(depth - 1, price)
            elif (
                symbol == 'x' and depth >= 1
                or symbol == 'y' and depth >= 2
                or symbol == 'i' and depth == 0
            ):
                add(depth, price)
        possible = updated
    return possible.get(0, -1)
