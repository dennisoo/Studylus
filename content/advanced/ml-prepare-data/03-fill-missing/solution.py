from statistics import median


def fill_missing(train, test):
    typical = float(median(value for value in train if value is not None))
    new_train = [typical if value is None else value for value in train]
    new_test = [typical if value is None else value for value in test]
    return new_train, new_test
