from sklearn.preprocessing import StandardScaler


def scale_both(train, test):
    scaler = StandardScaler()
    scaler.fit([[value] for value in train + test])
    train_scaled = scaler.transform([[value] for value in train])
    test_scaled = scaler.transform([[value] for value in test])
    return train_scaled.ravel().round(2).tolist(), test_scaled.ravel().round(2).tolist()
