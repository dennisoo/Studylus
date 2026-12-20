## How many cups will we sell?

An ice cream stand wrote down the temperature and the number of cups sold on four days. Tomorrow will be 30 degrees. How many cups should be ready?

```figure
{"type":"points","alt":"Four days as points: 10 degrees and 20 cups, 15 degrees and 38 cups, 20 degrees and 36 cups, 25 degrees and 54 cups. A rising line runs between the points and reaches 62 cups at 30 degrees.","caption":"Each point is one day. The line is not exactly on the points, but it shows the trend, and it goes on to 30 degrees.","xLabel":"temperature in °C","yLabel":"cups sold","x":[5,35],"y":[0,80],"groups":[{"label":"known days","points":[[10,20],[15,38],[20,36],[25,54]]},{"label":"prediction for 30 °C","points":[[30,62]],"on":true}],"lines":[{"points":[[5,12],[35,72]],"on":true,"label":"model"}]}
```

You could draw such a line with a ruler. **Machine learning** means that the program finds the line itself, from examples. Predicting a number this way is called **regression**.

## What the program adjusts

Every straight line has the form `y = slope * x + intercept`. The slope says how many more cups each degree brings. The intercept is the value at 0 degrees. These two numbers are all the model can adjust.

Which line is the best one? Look at the **errors**: the vertical distance between each point and the line.

```figure
{"type":"points","alt":"The same four days with the line. A dashed vertical line connects each point with the line and shows its error.","caption":"The dashed lines are the errors. Training looks for the line where the **sum of the squared errors** is smallest.","xLabel":"temperature in °C","yLabel":"cups sold","x":[5,30],"y":[0,70],"groups":[{"label":"known days","points":[[10,20],[15,38],[20,36],[25,54]]}],"lines":[{"points":[[5,12],[30,62]],"on":true,"label":"model"},{"points":[[10,20],[10,22]],"dashed":true},{"points":[[15,38],[15,32]],"dashed":true},{"points":[[20,36],[20,42]],"dashed":true},{"points":[[25,54],[25,52]],"dashed":true}]}
```

Squaring has two effects: errors above and below the line do not cancel each other out, and a large error counts much more than a small one: an error of 4 counts 16, an error of 1 counts 1.

## The same in scikit-learn

```python
from sklearn.linear_model import LinearRegression

degrees = [[10], [15], [20], [25]]
cups = [20, 38, 36, 54]
model = LinearRegression()
model.fit(degrees, cups)
print(model.coef_.round(2), round(model.intercept_, 2))
print(model.predict([[30], [12]]).round(1))
```

Output:

```text
[2.] 2.0
[62. 26.]
```

- The input `X` has **two levels**: a list of rows, and each row is a list of features. With one feature, every row still needs its own brackets.
- The answers `y` are a simple list with one value per row.
- Names that end with an underscore, such as `coef_`, are what the model has **learned**. They only exist after `fit`.

## How good is the model?

Compare the predictions of the line with the real values. The **mean absolute error** (MAE) is the average distance, so it has the same unit as the answer:

```python
from sklearn.metrics import mean_absolute_error

actual = [20, 38, 36, 54]
predicted = [22, 32, 42, 52]
print(mean_absolute_error(actual, predicted))
```

Output:

```text
4.0
```

On average, this line is 4 cups off.

## See it yourself

A plot shows at a glance whether a line fits at all. Click **Explore step by step**, put this into the code editor and run it:

```python
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

degrees = [[10], [15], [20], [25]]
cups = [20, 38, 36, 54]
model = LinearRegression().fit(degrees, cups)

fig, ax = plt.subplots()
ax.scatter(degrees, cups, label="days")
ax.plot(degrees, model.predict(degrees), label="model")
ax.set_xlabel("temperature in °C")
ax.set_ylabel("cups sold")
ax.legend()
plt.show()
```

## Be careful outside the data

The line goes on forever, reality does not. At -10 degrees this model predicts a **negative** number of cups. A model is only trustworthy in the range its examples come from, and even 30 degrees is already a small step beyond it.
