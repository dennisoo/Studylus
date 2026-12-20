from sklearn.linear_model import LinearRegression

degrees = [[10], [15], [20], [25]]
cups = [20, 38, 36, 54]
model = LinearRegression()
model.fit(degrees, cups)
predicted = model.predict([[30]])
print(model.coef_.round(2), round(model.intercept_, 2), predicted.round(1))
