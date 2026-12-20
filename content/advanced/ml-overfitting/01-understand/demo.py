from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X = [[1], [2], [4], [7], [8], [11], [13], [14]]
y = [0, 1, 0, 0, 1, 1, 0, 1]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)
model = KNeighborsClassifier(n_neighbors=1)
model.fit(X_train, y_train)
print(model.score(X_train, y_train), model.score(X_test, y_test))
