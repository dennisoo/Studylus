from sklearn.neighbors import KNeighborsClassifier

X = [[1], [2], [3], [4]]
y = [0, 1, 0, 1]
model = KNeighborsClassifier(n_neighbors=1)
model.fit(X, y)
print(model.score(X, y))

X_new = [[1.4], [2.6]]
y_new = [0, 1]
print(model.score(X_new, y_new))
