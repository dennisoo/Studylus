`honest_accuracy(X, y)` should tell how well a nearest neighbour model (`n_neighbors=1`) predicts rows it has **never seen**. It splits the data with `test_size=0.25` and `random_state=0`, trains on the training part, and returns the accuracy rounded to 2 decimals.

But the function returns 1.0 for every data set, even for labels that follow no pattern. Click **Check**, look at which rows the score is calculated on, and fix the function.
