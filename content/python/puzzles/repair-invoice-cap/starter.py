def invoice_total(usages):
    charge = 0
    for usage in usages:
        charge += 2 * usage + min(3, max(0, usage - 4))
    return charge
