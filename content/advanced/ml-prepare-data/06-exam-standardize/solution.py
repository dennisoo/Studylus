def standardize(train, test):
    mean = sum(train) / len(train)
    spread = (sum((value - mean) ** 2 for value in train) / len(train)) ** 0.5
    if spread == 0:
        spread = 1
    return [round((value - mean) / spread, 2) for value in train], [round((value - mean) / spread, 2) for value in test]
