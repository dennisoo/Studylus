from sklearn.neighbors import KNeighborsClassifier


def knn_predict(train_points, train_labels, new_points):
    model = KNeighborsClassifier(n_neighbors=3)
    model.fit(train_points, train_labels)
    return model.predict(new_points).tolist()
