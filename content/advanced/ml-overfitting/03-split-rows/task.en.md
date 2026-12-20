Write `split_rows(rows, test_share)`. `rows` is a list of any values, and `test_share` is a number between 0 and 1, such as `0.25`. Cut the list into a training part and a test part **without shuffling**.

- The number of test rows is `len(rows) * test_share`, **rounded up** to a whole number. This is what `train_test_split` does.
- The test part is the **last** rows of the list. The training part is all the rows before.
- Return both parts as a tuple `(train, test)` of lists. Do not change `rows`.
- An empty list gives two empty lists.

Example: ten rows and `0.25` give 2.5, which is rounded up to 3 test rows, so the test part is the last three rows.
