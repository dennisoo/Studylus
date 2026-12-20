## Is the data ready?

A small table of six people. Before anything else, **look at it**. Two questions come first: what is missing, and does anything look strange?

```python
import pandas as pd

df = pd.DataFrame({
    "age": [25, 32, 47, 51, 38, 29],
    "income": [28000, 35000, 52000, 410000, 41000, None],
    "colour": ["red", "blue", "red", "green", "blue", "red"],
})
print(df.describe())
print(df.isna().sum())
```

Output:

```text
            age         income
count   6.00000       5.000000
mean   37.00000  113200.000000
std    10.29563  166149.631357
min    25.00000   28000.000000
25%    29.75000   35000.000000
50%    35.00000   41000.000000
75%    44.75000   52000.000000
max    51.00000  410000.000000
age       0
income    1
colour    0
dtype: int64
```

- `describe()` summarises the number columns. Look at `count`: income has 5 values, age has 6. One income is missing.
- `isna().sum()` counts the missing values per column. It confirms it: one.
- The `max` of the income is 410000, but the median (`50%`) is only 41000. The mean (113200) is dragged up by that one value.

A plot shows such a value at once:

```figure
{"type":"points","alt":"Five people as points, age on the horizontal axis and income on the vertical axis. Four points lie close together between 28000 and 52000. One point at age 51 lies far above them at 410000.","caption":"One point stands far away from the rest: an **outlier**. It may be a typo (41000?) or a real value. Check it before you decide what to do.","xLabel":"age","yLabel":"income","x":[20,55],"y":[0,450000],"groups":[{"label":"normal","points":[[25,28000],[32,35000],[47,52000],[38,41000]]},{"label":"outlier","points":[[51,410000]],"on":true}]}
```

```python
import matplotlib.pyplot as plt

ages = [25, 32, 47, 51, 38]
incomes = [28000, 35000, 52000, 410000, 41000]

fig, ax = plt.subplots()
ax.scatter(ages, incomes)
ax.set_xlabel("age")
ax.set_ylabel("income")
plt.show()
```

## Missing values

A model cannot calculate with a gap. There are two simple ways out, and each one costs something:

- **Drop** the row (`dropna()`). Nothing is invented, but the row is lost, with all its other columns. If many rows have a gap, little is left.
- **Fill** the gap with a typical value. The row stays, but the value is a guess. The **median** is a good choice, because an outlier hardly moves it. The mean would be pulled towards 410000.

```python
import pandas as pd

df = pd.DataFrame({"income": [28000, 35000, 52000, 410000, 41000, None]})
print(df.dropna().shape)
median = df["income"].median()
print(median, df["income"].mean())
df["income"] = df["income"].fillna(median)
print(df["income"].tolist())
```

Output:

```text
(5, 1)
41000.0 113200.0
[28000.0, 35000.0, 52000.0, 410000.0, 41000.0, 41000.0]
```

## Text becomes numbers

A model needs numbers. A column such as `colour` holds text. The obvious fix is to number the colours: red = 1, blue = 2, green = 3. This is **wrong**: the model would treat green as three times red, and blue as the middle between them. There is no such order.

The fix is one **0/1 column per colour**. Exactly one of them is 1 in each row. This is called **one-hot encoding**.

```figure
{"type":"cells","alt":"A table with three columns, blue, green and red, and four rows. The row for red is 0, 0, 1. The row for blue is 1, 0, 0. The row for green is 0, 1, 0. A fourth row for the unknown colour pink is 0, 0, 0.","caption":"Each colour gets its own column. A colour the encoder has never seen (pink) can be all zeros, instead of a crash.","rows":[{"label":"red","items":[0,0,1],"above":["blue","green","red"],"on":[2]},{"label":"blue","items":[1,0,0],"on":[0]},{"label":"green","items":[0,1,0],"on":[1]},{"label":"pink","items":[0,0,0],"dim":[0,1,2]}]}
```

```python
import pandas as pd
from sklearn.preprocessing import OneHotEncoder

colours = pd.Series(["red", "blue", "red", "green"])
print(pd.get_dummies(colours, dtype=int))

encoder = OneHotEncoder(handle_unknown="ignore")
encoder.fit([["red"], ["blue"], ["green"]])
print(encoder.categories_[0].tolist())
print(encoder.transform([["green"], ["pink"]]).toarray())
```

Output:

```text
   blue  green  red
0     0      0    1
1     1      0    0
2     0      0    1
3     0      1    0
['blue', 'green', 'red']
[[0. 1. 0.]
 [0. 0. 0.]]
```

- `pd.get_dummies` is quick for a look at the data.
- `OneHotEncoder` remembers the colours it saw in `fit`. With `handle_unknown="ignore"`, a new colour such as pink becomes a row of zeros. Without it, `transform` stops with an error.
- The encoder returns a sparse matrix by default (it stores only the ones). `toarray()` makes a normal array, so that you can read it.

## Scaling

Now two number columns: age (24 to 60) and income (30000 to 90000). The label says whether the person bought a product, `yes` or `no`. **k nearest neighbours** finds the closest rows by distance. For the new person (30 years, 42000) the program calculates the distance to everyone else:

```figure
{"type":"cells","alt":"Two rows. Person A, 60 years and 41000 income: age gap 30, income gap 1000, distance 1000.4. Person B, 28 years and 38000 income: age gap 2, income gap 4000, distance 4000.0.","caption":"A is 30 years older, but the income gap is the only thing that counts: 1000 beats 4000. The program picks A as the nearest.","rows":[{"label":"A: 60, 41000","items":[30,1000,1000.4],"above":["age gap","income gap","distance"],"on":[2]},{"label":"B: 28, 38000","items":[2,4000,4000.0]}]}
```

The income is in the tens of thousands, the age in the tens. A difference of 30 years is nothing next to a difference of 1000 euros, because the distance formula only sees the numbers, not their units. The feature with the large numbers **drowns** the other one.

The fix: bring all columns to the same scale. **Standardizing** subtracts the mean of the column and divides by its standard deviation. Afterwards each column has the mean 0 and a spread of about 1.

```figure
{"type":"points","alt":"The same six people after scaling, income on the horizontal axis and age on the vertical axis, both from about -1.5 to 2. The new person is at the lower left, very close to the person B, who is a yes. Person A, who is a no, is high above.","caption":"After scaling, age counts as much as income. The new person is joined to the nearest person, B (yes), only 0.25 away. A (no) is 2.2 away.","xLabel":"scaled income","yLabel":"scaled age","x":[-1.5,2.5],"y":[-1.5,2],"groups":[{"label":"no","points":[[-0.52,1.55],[1.97,1.18]]},{"label":"yes","points":[[-0.16,-0.57],[-0.67,-0.79],[0.45,-0.28],[-1.08,-1.08]]},{"label":"new person","points":[[-0.47,-0.65]],"on":true}],"lines":[{"points":[[-0.47,-0.65],[-0.67,-0.79]],"on":true}]}
```

```python
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler

X = [[60, 41000], [31, 48000], [28, 38000], [55, 90000], [35, 60000], [24, 30000]]
y = ["no", "yes", "yes", "no", "yes", "yes"]
new = [[30, 42000]]

plain = KNeighborsClassifier(n_neighbors=1).fit(X, y)
print(plain.predict(new))

scaler = StandardScaler().fit(X)
scaled = KNeighborsClassifier(n_neighbors=1).fit(scaler.transform(X), y)
print(scaler.mean_.round(1).tolist(), scaler.scale_.round(1).tolist())
print(scaled.predict(scaler.transform(new)))
```

Output:

```text
['no']
[38.8, 51166.7] [13.7, 19667.4]
['yes']
```

The answer changed from `no` to `yes`, only because of the scale. `StandardScaler` learned the mean and the spread of each column in `fit`. `transform` applies them, to the training rows **and** to the new person. Both must use the same numbers.

## The term

**Preprocessing** is everything you do to the data before the model. A **one-hot encoding** turns a category into 0/1 columns. **Standardizing** (or scaling) gives every column the mean 0 and a spread of 1. Not every model needs scaling: k nearest neighbours does, because it compares distances.
