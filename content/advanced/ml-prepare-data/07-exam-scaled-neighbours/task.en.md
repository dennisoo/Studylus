Write `predict_new(train_rows, labels, new_rows)`. `train_rows` is a list of rows with two numbers each (an age and an income), `labels` is the list of texts that belong to the rows, and `new_rows` is a list of rows with the same two numbers.

Build a pipeline with `make_pipeline` from a `StandardScaler` and a `KNeighborsClassifier(n_neighbors=3)`. Fit it on `train_rows` and `labels`, and return the predicted labels for `new_rows` as a plain Python list of texts (`.tolist()`).

The scaler must learn from `train_rows` only, and the new rows must be scaled with it. Without the scaler, the income would decide alone, and some predictions would be different.
