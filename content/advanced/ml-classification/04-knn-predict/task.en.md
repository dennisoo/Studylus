Write `knn_predict(train_points, train_labels, new_points)`.

`train_points` is a list of known points, each one a list of two numbers. `train_labels` holds the label of each point as a string. `new_points` is a list with at least one point to classify.

Train a `KNeighborsClassifier` with `n_neighbors=3` on the known points and return the predicted labels for `new_points` as a **list of str**, one per new point and in the same order.
