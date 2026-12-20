## Why it matters

A model is tested on rows it has never seen. That only works if the test rows really were **unseen**, in every step. The median, the mean and the standard deviation are learned from data. If the test rows are part of that, they have already influenced the preparation, and the test score can look better than it should.

Here are three training ages and one test age. The mean is a number that the preparation **learns**:

```figure
{"type":"cells","alt":"Three rows. Training: 20, 30, 40, learned mean 30. Test: 90, scaled with the mean 30 and not changing it. Wrong: 20, 30, 40, 90 together, mean 45, the test row has leaked into it.","caption":"The correct mean comes from the training rows. In the wrong row, the test value has pulled the mean from 30 to 45.","rows":[{"label":"train","items":[20,30,40],"on":[0,1,2],"note":"mean 30"},{"label":"test","items":[90],"note":"uses 30, never changes it"},{"label":"wrong","items":[20,30,40,90],"dim":[0,1,2],"on":[3],"note":"mean 45: leak"}]}
```

The rule has two halves:

- `fit` (or `fit_transform`) only on the **training** part.
- `transform` on training and test part, with the numbers learned in `fit`.

```python
import pandas as pd
from sklearn.preprocessing import StandardScaler

train = [[20], [30], [40]]
test = [[90]]

scaler = StandardScaler()
train_scaled = scaler.fit_transform(train)
test_scaled = scaler.transform(test)
print(scaler.mean_, scaler.scale_.round(2))
print(train_scaled.ravel().round(2), test_scaled.ravel().round(2))
print(pd.Series([20, 30, 40]).std())
```

Output:

```text
[30.] [8.16]
[-1.22  0.    1.22] [7.35]
10.0
```

- The test value 90 becomes 7.35: far from the training rows. That is the honest answer. A scaler fitted on the test row alone would give it 0.0, as if nothing were unusual.
- Look at the last line: `StandardScaler` divides by 8.16 (the **population** standard deviation, `ddof=0`), but pandas `.std()` gives 10.0 (the **sample** standard deviation, `ddof=1`). Both are fine, but they are different numbers. Do not mix them up when you check a result by hand.

## A pipeline does it for you

With many steps, it is easy to forget one `fit`. A **pipeline** chains the steps and runs them in the right order. `fit` calls `fit_transform` on every step except the last, and the last step learns from the result. `predict` only calls `transform` on the steps, and `predict` on the last one.

```figure
{"type":"cells","alt":"A table with the three steps imputer, scaler and k nearest as columns. In the row fit, the steps learn the median, then the mean and standard deviation, then store the rows. In the row predict, they fill the gaps, scale, and find the neighbours. Both rows only use the numbers from the training rows.","caption":"Everything that is learned happens in `fit`, on the training rows. `predict` only applies it.","rows":[{"label":"steps","items":["imputer","scaler","k nearest"],"above":["step 1","step 2","step 3"]},{"label":"fit(train)","items":["learns the median","learns mean, std","stores the rows"],"on":[0,1,2]},{"label":"predict(new)","items":["fills the gaps","scales","finds neighbours"]}]}
```

```python
import numpy as np
from sklearn.impute import SimpleImputer
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X = [
    [25, 28000], [32, 35000], [47, np.nan], [51, 52000], [38, 41000], [29, np.nan],
    [60, 41000], [31, 48000], [28, 38000], [55, 90000], [35, 60000], [24, 30000],
]
y = ["no", "yes", "no", "no", "yes", "yes", "no", "yes", "yes", "no", "yes", "yes"]

model = make_pipeline(
    SimpleImputer(strategy="median"),
    StandardScaler(),
    KNeighborsClassifier(n_neighbors=3),
)
print(cross_val_score(model, X, y, cv=3).round(2))
model.fit(X[:9], y[:9])
print(model.predict([[30, np.nan], [58, 45000]]))
print(model[1].mean_.round(1).tolist())
```

Output:

```text
[0.75 0.75 1.  ]
['yes' 'no']
[37.9, 40555.6]
```

- `make_pipeline` names the steps for you. `model[1]` is the second step, the scaler. After `fit`, its `mean_` comes from the first nine rows only.
- Missing values are `np.nan` here. `SimpleImputer(strategy="median")` fills them with the median of each column, learned in `fit`.
- `cross_val_score(model, ...)` clones the whole pipeline for each fold and fits it on the training folds only. The median and the scaler never see the fold they are tested on. If you scaled all rows **before** the cross-validation, every fold would be tested with a scaler that has seen it.
- New rows with a gap, such as `[30, np.nan]`, are handled by the pipeline in `predict` too.

## Different columns, different steps

Real tables mix number columns and text columns. A **ColumnTransformer** applies one step (or a small pipeline) to each group of columns and puts the results side by side.

```figure
{"type":"cells","alt":"The columns age and income go through a pipeline of median filling and scaling. The column colour goes through the one-hot encoder. The result has five columns: age, income, and one column each for blue, green and red.","caption":"Number columns get the median and the scaler. The text column gets the one-hot encoder. The results are joined.","rows":[{"label":"age, income","items":["fill median","scale"],"above":["step 1","step 2"],"note":"for numbers"},{"label":"colour","items":["one-hot"],"above":["step 1"],"note":"for text"},{"label":"joined","items":["age","income","blue","green","red"],"on":[2,3,4]}]}
```

```python
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

df = pd.DataFrame({
    "age": [25, 32, 47, 51, 38, 29],
    "income": [28000, 35000, 52000, 410000, 41000, None],
    "colour": ["red", "blue", "red", "green", "blue", "red"],
})
y = ["yes", "yes", "no", "no", "yes", "no"]

numbers = make_pipeline(SimpleImputer(strategy="median"), StandardScaler())
prepare = ColumnTransformer([
    ("numbers", numbers, ["age", "income"]),
    ("colour", OneHotEncoder(handle_unknown="ignore"), ["colour"]),
])
model = make_pipeline(prepare, KNeighborsClassifier(n_neighbors=3))
model.fit(df, y)

new = pd.DataFrame({"age": [30], "income": [None], "colour": ["pink"]})
print(model.predict(new))
print(prepare.transform(df).shape)
```

Output:

```text
['yes']
(6, 5)
```

The new person has a missing income and an unknown colour. The pipeline fills the first with the training median and turns the second into zeros. No extra code is needed, because the whole chain is one object. That is the point: **one object that can be fitted, saved, cross-validated and used for new data**.
