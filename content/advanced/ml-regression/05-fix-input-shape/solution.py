import numpy as np
from sklearn.linear_model import LinearRegression


def weekly_growth(weeks, heights):
    rows = np.array(weeks).reshape(-1, 1)
    model = LinearRegression()
    model.fit(rows, heights)
    return round(float(model.coef_[0]), 1)
