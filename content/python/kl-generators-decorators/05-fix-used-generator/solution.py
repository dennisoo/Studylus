def shares(amounts):
    positive = [amount for amount in amounts if amount > 0]
    total = sum(positive)
    return [amount / total for amount in positive]
