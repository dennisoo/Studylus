import orders


def totals_per_customer(path="orders.json"):
    totals = {}
    for order in orders.load_orders(path):
        customer = order["customer"]
        totals[customer] = totals.get(customer, 0) + order["amount"]
    return totals
