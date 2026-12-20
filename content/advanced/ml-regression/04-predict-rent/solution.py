from sklearn.linear_model import LinearRegression


def predict_rent(sizes, rents, size):
    rows = [[value] for value in sizes]
    model = LinearRegression()
    model.fit(rows, rents)
    return round(float(model.predict([[size]])[0]))
