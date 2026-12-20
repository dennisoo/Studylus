def one_hot(values, categories):
    return [[int(value == category) for category in categories] for value in values]
