Write `train_and_test_score(X, y, depth)`. `X` is a list of rows (each row is a list of numbers), `y` is the list of labels, and `depth` is a whole number of at least 1.

1. Split the data with `train_test_split(X, y, test_size=0.25, random_state=0)`.
2. Train a `DecisionTreeClassifier(max_depth=depth, random_state=0)` on the **training** part.
3. Return a tuple `(train_score, test_score)`. The training score is the accuracy on the training part, and the test score is the accuracy on the test part. Round both to 2 decimals.

A deep tree usually has a much better training score than test score. This gap is what you want to see.
