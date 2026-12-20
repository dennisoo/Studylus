def invoice_total(usages):
    base = 2 * sum(usages)
    surcharge = sum(max(0, value - 4) for value in usages)
    return base + min(3, surcharge)
