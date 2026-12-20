rate = 0.05


def price_with_tax(amount, rate=0.1):
    total = round(amount * (1 + rate), 2)
    return total, rate


final, used = price_with_tax(20, rate=0.2)
print(final, used, rate)
