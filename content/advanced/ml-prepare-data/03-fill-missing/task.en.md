Write `fill_missing(train, test)`. Both are lists of numbers, and some entries are `None`. `train` has at least one number.

Replace every `None`, in **both** lists, with the median of the known numbers of `train`, as a float. The numbers that are not `None` stay as they are. Return the two new lists as a tuple `(new_train, new_test)`.

The test list must not influence the median: it stands for data that is not available when the model is trained. For an even number of known values, the median is the mean of the two middle values.

Do not change the lists you get.
