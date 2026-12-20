from sklearn.neighbors import KNeighborsClassifier

sizes = [[7, 6], [8, 7], [8, 4], [9, 6], [5, 9], [6, 11], [4, 8], [7, 9]]
fruit = ["apple", "apple", "apple", "apple", "pear", "pear", "pear", "pear"]
model = KNeighborsClassifier(n_neighbors=3)
model.fit(sizes, fruit)
print(model.classes_)
print(model.predict([[7, 8]]))
print(model.predict_proba([[7, 8]]).round(2))
