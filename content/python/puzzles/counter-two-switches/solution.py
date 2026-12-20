def turn(pins, base):
    n = len(base)
    valid = 0
    for offset in range(n):
        for i, pin in enumerate(pins):
            j = (i + offset) % n
            if pin == 'x' and base[j] == base[(j + 1) % n]:
                break
        else:
            valid += 1
    return valid
