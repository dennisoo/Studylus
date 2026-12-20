from sklearn.linear_model import LinearRegression

boxes = [[1], [2], [3]]
price = [7, 9, 11]
model = LinearRegression()
model.fit(boxes, price)
print(round(model.coef_[0]), round(model.intercept_))
print(len(model.predict([[4], [10]])))
print(round(model.predict([[10]])[0]))
