from sklearn.model_selection import KFold

rows = ["a", "b", "c", "d", "e", "f", "g"]
folds = KFold(n_splits=3)
for train, valid in folds.split(rows):
    print(train.tolist(), valid.tolist())
