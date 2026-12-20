def slot(offers):
    chosen = 0
    for day in offers:
        if day == 0:
            chosen = 0
        elif not chosen or abs(day) <= abs(chosen):
            chosen = day
    return chosen
