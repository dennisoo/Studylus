## Choosing a setting

Most models have **settings** that you choose before training: the depth of a decision tree (`max_depth`), the number of neighbours (`n_neighbors`), the degree of a curve. Such a setting decides how flexible the model is. A very shallow tree underfits, a very deep tree overfits. For the neighbours it is the other way round: one neighbour overfits, very many underfit. So we have to find a value in between.

The obvious way is to try several values and keep the one with the best score. But **on which data**?

- On the **training data**: wrong. The most flexible model always wins there, as the last lesson showed.
- On the **test data**: also wrong. Each time we look at the test score and decide something, the test data leaks into our choice. After we have picked the best of many values, the test score is too optimistic, because we picked it for exactly this data.

Think of three kinds of exams. The textbook exercises are the **training data**. A practice exam helps you see what works. This is the **validation data**. The final exam is the **test data**, and you see it **once**, at the very end.

## Validation data and cross-validation

One way is to cut a validation part out of the training data. The problem: with little data, this validation part is small, and one lucky or unlucky row changes the result. **Cross-validation** uses all the training rows for validation, one part after the other.

```figure
{"type":"cells","alt":"Five rows of ten cells numbered 1 to 10. In each row, a different pair of neighbouring cells is highlighted: 1 and 2 in round 1, 3 and 4 in round 2, and so on up to 9 and 10 in round 5.","caption":"5-fold cross-validation with ten rows. In each round, the highlighted pair is the validation part and the other eight rows are the training part.","rows":[{"label":"Round 1","items":[1,2,3,4,5,6,7,8,9,10],"on":[0,1]},{"label":"Round 2","items":[1,2,3,4,5,6,7,8,9,10],"on":[2,3]},{"label":"Round 3","items":[1,2,3,4,5,6,7,8,9,10],"on":[4,5]},{"label":"Round 4","items":[1,2,3,4,5,6,7,8,9,10],"on":[6,7]},{"label":"Round 5","items":[1,2,3,4,5,6,7,8,9,10],"on":[8,9]}]}
```

In 5-fold cross-validation, the training rows are cut into 5 parts, called **folds**. Five rounds follow. In each round, one fold is the validation part and the model is trained on the other four folds. This gives five scores. Their **average** is the score of the setting. Each row is used for validation exactly once.

Folds may have different sizes. If the number of rows does not divide evenly, the first folds get one more row. With 7 rows in 3 folds, the sizes are 3, 2 and 2:

```python
from sklearn.model_selection import KFold

rows = ["a", "b", "c", "d", "e", "f", "g"]
folds = KFold(n_splits=3)
for train, valid in folds.split(rows):
    print(train.tolist(), valid.tolist())
```

Output:

```text
[3, 4, 5, 6] [0, 1, 2]
[0, 1, 2, 5, 6] [3, 4]
[0, 1, 2, 3, 4] [5, 6]
```

## In scikit-learn

`cross_val_score(model, X, y, cv=...)` does all rounds and returns one score per round. Some details:

- The scorer `"neg_mean_absolute_error"` gives the error with a minus sign. scikit-learn expects that a higher score is always better, so errors are negated. We turn the sign back.
- `cross_val_score` trains copies of the model. The model you pass in stays untrained.
- `cv=5` is a short form. For a regressor it means 5 folds in the original order. For a classifier it means folds that keep the class shares, like `stratify`. Our rows are sorted by `x`, so we pass `KFold(n_splits=5, shuffle=True, random_state=0)`. Otherwise, one fold would hold only the largest `x` values, and a tree cannot predict beyond the range it has seen.

The full recipe: first split off the test data and leave it alone. Then compare the settings with cross-validation on the training part only. Fit the best one on the whole training part, and score it on the test data once.

```python
import numpy as np
from sklearn.model_selection import KFold, cross_val_score, train_test_split
from sklearn.tree import DecisionTreeRegressor

X = [[number] for number in range(1, 25)]
y = [
    5.5, 4.9, 4.2, 3.8, 3.5, 7.2, 6.6, 7.2,
    8.9, 9.9, 7.1, 12.9, 8.9, 15.8, 14.4, 13.4,
    17.0, 15.6, 17.4, 17.2, 19.5, 20.1, 17.6, 18.8,
]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)
folds = KFold(n_splits=5, shuffle=True, random_state=0)

for depth in range(1, 8):
    model = DecisionTreeRegressor(max_depth=depth, random_state=0)
    scores = cross_val_score(
        model, X_train, y_train, cv=folds, scoring="neg_mean_absolute_error"
    )
    print(depth, round(float(-scores.mean()), 2))

best = DecisionTreeRegressor(max_depth=3, random_state=0)
best.fit(X_train, y_train)
test_error = np.mean(np.abs(best.predict(X_test) - y_test))
print("test error:", round(float(test_error), 2))
```

Output:

```text
1 2.72
2 2.04
3 1.51
4 1.69
5 1.72
6 1.72
7 1.72
test error: 1.97
```

The line for `max_depth=3` has the smallest validation error, so we take it. The test error at the end is the number to report. It is higher than the validation error of depth 3, and that is normal: we picked the depth because its validation error was lowest. In the picture, the training error keeps falling as the tree gets deeper, but the validation error goes up again. This is overfitting, found without touching the test data.

```figure
{"type":"lines","alt":"Error against the depth of the tree, from 1 to 7. The training error falls from 1.69 to 0.0. The validation error is lowest at depth 3 with 1.51, and then rises.","caption":"The training error keeps falling. The validation error from cross-validation has its lowest point at depth 3.","xLabel":"max_depth of the tree","yLabel":"average error","lines":[{"label":"training error","values":[1.69,0.96,0.43,0.19,0.0,0.0,0.0]},{"label":"validation error (5-fold)","values":[2.72,2.04,1.51,1.69,1.72,1.72,1.72],"on":true}]}
```

## Remember

- Choose settings with validation data or cross-validation, never with the test data.
- The test data is used once, at the very end.
- The numbers from a small data set like this one jump around. Use them to see the idea, not as a rule.
