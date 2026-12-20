## Two students, one old exam

Two students prepare for an exam. One of them learns the questions of last year's exam **by heart**, with all the answers. The other one tries to **understand** the subject.

On last year's exam, both get full marks. On this year's exam, with new questions, the first student fails. A perfect result on questions you have already seen says nothing about new questions.

A model can do the same. If it is flexible enough, it memorizes its training examples, together with all the random noise in them. This is called **overfitting**.

## Too simple, about right, too flexible

Here are eight training points. They rise and then flatten out, and each one is a little off because of noise. We fit three curves to them. The degree of a curve says how flexible it is: degree 1 is a straight line, and each step up lets the curve bend more.

```figure
{"type":"points","alt":"Eight training points that rise and flatten out. A straight line misses the bend. A curve of degree 2 follows the bend. A wiggly curve of degree 7 goes through every point and swings up and down between them.","caption":"The straight line is too simple. The gentle curve fits. The wiggly curve touches every point, but it also follows the random noise.","xLabel":"x","yLabel":"y","x":[0,11],"y":[0,18],"groups":[{"label":"training points","points":[[1,3.4],[2,8.1],[3,9.4],[4,9.7],[6,14.0],[7,11.4],[9,14.5],[10,12.2]]}],"lines":[{"label":"degree 1 (too simple)","points":[[1.0,6.47],[1.25,6.7],[1.5,6.92],[1.75,7.15],[2.0,7.38],[2.25,7.61],[2.5,7.83],[2.75,8.06],[3.0,8.29],[3.25,8.52],[3.5,8.74],[3.75,8.97],[4.0,9.2],[4.25,9.43],[4.5,9.65],[4.75,9.88],[5.0,10.11],[5.25,10.34],[5.5,10.57],[5.75,10.79],[6.0,11.02],[6.25,11.25],[6.5,11.48],[6.75,11.7],[7.0,11.93],[7.25,12.16],[7.5,12.39],[7.75,12.61],[8.0,12.84],[8.25,13.07],[8.5,13.3],[8.75,13.52],[9.0,13.75],[9.25,13.98],[9.5,14.21],[9.75,14.43],[10.0,14.66]]},{"label":"degree 2 (fits)","points":[[1.0,4.36],[1.25,5.01],[1.5,5.64],[1.75,6.24],[2.0,6.82],[2.25,7.37],[2.5,7.91],[2.75,8.41],[3.0,8.9],[3.25,9.36],[3.5,9.79],[3.75,10.2],[4.0,10.59],[4.25,10.95],[4.5,11.29],[4.75,11.6],[5.0,11.89],[5.25,12.16],[5.5,12.4],[5.75,12.62],[6.0,12.81],[6.25,12.98],[6.5,13.13],[6.75,13.25],[7.0,13.35],[7.25,13.42],[7.5,13.47],[7.75,13.49],[8.0,13.49],[8.25,13.47],[8.5,13.42],[8.75,13.35],[9.0,13.25],[9.25,13.13],[9.5,12.99],[9.75,12.82],[10.0,12.63]],"on":true},{"label":"degree 7 (memorizes)","points":[[1.0,3.4],[1.25,4.23],[1.5,5.59],[1.75,6.97],[2.0,8.1],[2.25,8.87],[2.5,9.29],[2.75,9.43],[3.0,9.4],[3.25,9.32],[3.5,9.3],[3.75,9.41],[4.0,9.7],[4.25,10.17],[4.5,10.81],[4.75,11.55],[5.0,12.32],[5.25,13.03],[5.5,13.6],[5.75,13.94],[6.0,14.0],[6.25,13.75],[6.5,13.19],[6.75,12.37],[7.0,11.4],[7.25,10.39],[7.5,9.52],[7.75,8.94],[8.0,8.85],[8.25,9.35],[8.5,10.53],[8.75,12.33],[9.0,14.5],[9.25,16.58],[9.5,17.78],[9.75,16.89],[10.0,12.2]],"dashed":true}]}
```

- The **straight line** is too simple. It cannot follow the bend, so it is off almost everywhere. This is called **underfitting**.
- The **curve of degree 2** follows the bend and ignores the small random jumps. It fits.
- The **curve of degree 7** goes through every single point. It has eight numbers to adjust, and there are eight points, so it can hit all of them. Between the points it swings up and down. That is overfitting.

## The honest test: new data

How do we find out which curve is good? Not by looking at the training points: the wiggly curve wins there. We keep some data **hidden** while training, and use it only for judging. The data we train on is the **training data**. The hidden part is the **test data**. It plays the role of the new exam.

```figure
{"type":"points","alt":"The wiggly curve of degree 7 passes through the eight training points. Eight new test points lie off the curve. Dashed vertical lines show how far the curve is from each new point.","caption":"The curve is perfect on its training points. On new points it is often far off, shown by the dashed lines.","xLabel":"x","yLabel":"y","x":[0,11],"y":[0,18],"groups":[{"label":"training points","points":[[1,3.4],[2,8.1],[3,9.4],[4,9.7],[6,14.0],[7,11.4],[9,14.5],[10,12.2]]},{"label":"new test points","points":[[1.5,6.0],[2.5,8.2],[3.5,9.0],[5,12.5],[5.5,12.8],[7.5,13.2],[8,15.8],[9.5,14.2]],"on":true}],"lines":[{"label":"degree 7","points":[[1.0,3.4],[1.25,4.23],[1.5,5.59],[1.75,6.97],[2.0,8.1],[2.25,8.87],[2.5,9.29],[2.75,9.43],[3.0,9.4],[3.25,9.32],[3.5,9.3],[3.75,9.41],[4.0,9.7],[4.25,10.17],[4.5,10.81],[4.75,11.55],[5.0,12.32],[5.25,13.03],[5.5,13.6],[5.75,13.94],[6.0,14.0],[6.25,13.75],[6.5,13.19],[6.75,12.37],[7.0,11.4],[7.25,10.39],[7.5,9.52],[7.75,8.94],[8.0,8.85],[8.25,9.35],[8.5,10.53],[8.75,12.33],[9.0,14.5],[9.25,16.58],[9.5,17.78],[9.75,16.89],[10.0,12.2]]},{"points":[[1.5,6.0],[1.5,5.59]],"dashed":true},{"points":[[2.5,8.2],[2.5,9.29]],"dashed":true},{"points":[[3.5,9.0],[3.5,9.3]],"dashed":true},{"points":[[5,12.5],[5,12.32]],"dashed":true},{"points":[[5.5,12.8],[5.5,13.6]],"dashed":true},{"points":[[7.5,13.2],[7.5,9.52]],"dashed":true},{"points":[[8,15.8],[8,8.85]],"dashed":true},{"points":[[9.5,14.2],[9.5,17.78]],"dashed":true}]}
```

The test points were not used for the fit. The wiggly curve misses several of them by a lot, and the dashed lines show how far.

Here are the numbers. The code calculates the average error of three curves, once on the training points and once on the test points. The error is the average distance, like in the regression lesson.

```python
import numpy as np

train_x = [1, 2, 3, 4, 6, 7, 9, 10]
train_y = [3.4, 8.1, 9.4, 9.7, 14.0, 11.4, 14.5, 12.2]
test_x = [1.5, 2.5, 3.5, 5, 5.5, 7.5, 8, 9.5]
test_y = [6.0, 8.2, 9.0, 12.5, 12.8, 13.2, 15.8, 14.2]

for degree in [1, 2, 7]:
    model = np.polynomial.Polynomial.fit(train_x, train_y, degree)
    train_error = np.mean(np.abs(model(np.array(train_x)) - train_y))
    test_error = np.mean(np.abs(model(np.array(test_x)) - test_y))
    print(degree, round(float(train_error), 2), round(float(test_error), 2))
```

Output:

```text
1 1.52 1.24
2 1.05 0.78
7 0.0 2.12
```

Degree 7 has a training error of 0.0, a perfect memory, and the worst test error. Degree 2 is not perfect on the training points, but it is the best on new points. (The test error of degree 1 is lower than its training error. That happens when the test points are by chance less noisy. With so few points, such things happen.)

## Training error and test error

We calculated these errors for every degree from 1 to 7.

```figure
{"type":"lines","alt":"Error against degree of the curve. The training error falls from 1.52 at degree 1 to 0 at degree 7. The test error is lowest at degree 2 and jumps to 2.12 at degree 7.","caption":"The training error falls with every step here. The test error first falls, then rises.","xLabel":"degree of the curve (higher = more flexible)","yLabel":"average error","lines":[{"label":"training error","values":[1.52,1.05,1.03,0.74,0.73,0.43,0.0]},{"label":"test error","values":[1.24,0.78,0.81,0.89,0.89,1.3,2.12],"on":true}]}
```

The **training error** goes down when the model gets more flexible, because there is more room to fit the examples. The **test error** goes down first, while the model learns the real pattern. Then it goes up again, because the model starts to learn the noise. In this example the test error is lowest at degree 2. The best model is not the one with the smallest training error.

## Splitting the data in scikit-learn

`train_test_split` cuts one data set into a training part and a test part. Here is a small data set with 20 customers. The two features are the hours they spent on the site and a number from their profile. The label says whether they bought something (1) or not (0). We split it and compare two settings of a nearest neighbours model: `n_neighbors=1`, which looks at only the closest training row, and `n_neighbors=5`.

```python
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X = [
    [5, 5], [6, 8], [5, 9], [9, 7], [1, 9],
    [8, 5], [10, 7], [10, 8], [3, 9], [4, 6],
    [8, 6], [8, 9], [1, 7], [4, 7], [10, 4],
    [3, 6], [4, 8], [1, 5], [7, 5], [5, 4],
]
y = [1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1, 0]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)
print(len(X_train), len(X_test))

for k in [1, 5]:
    model = KNeighborsClassifier(n_neighbors=k)
    model.fit(X_train, y_train)
    train_score = round(model.score(X_train, y_train), 2)
    test_score = round(model.score(X_test, y_test), 2)
    print(k, train_score, test_score)
```

Output:

```text
15 5
1 1.0 0.4
5 0.87 0.8
```

- `test_size=0.25` puts a quarter of the rows into the test part. With a float, scikit-learn rounds the number of test rows **up**: here `20 * 0.25 = 5`. The training part gets all other rows.
- The function returns the parts in this order: `X_train, X_test, y_train, y_test`. Rows and labels are cut in the same places.
- By default the rows are **shuffled** before the cut. A data set is often sorted, for example by date or by class. Without shuffling, the test part could contain only the last class, and that would not be a fair exam.
- `random_state=0` makes the shuffle repeatable. With the same number, you get the same split on every run.
- `model.score(X, y)` of a classifier is its **accuracy**: the share of rows that it predicts correctly.

The model with `n_neighbors=1` is the student who knows the old exam by heart. Each training row is its own nearest neighbour, so it gets all of its training rows right, and only 40 % of the test rows. The model with `n_neighbors=5` is a little worse on its training rows, but better on new rows.

With so few rows, one row changes a score by a large step, so do not trust the exact numbers.

## Keeping the shares of the groups

If one class is rare, a random split can leave it out of the test part. With `stratify=y`, both parts get about the same share of each class as the whole data set:

```python
from sklearn.model_selection import train_test_split

y = [1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1, 0]
X = list(range(len(y)))

_, _, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
print(sum(y), "of", len(y), "rows are class 1")
print(sum(y_train), "of", len(y_train), "training rows are class 1")
print(sum(y_test), "of", len(y_test), "test rows are class 1")
```

Output:

```text
11 of 20 rows are class 1
8 of 15 training rows are class 1
3 of 5 test rows are class 1
```

## Remember

- A perfect score on the training data says nothing. It can mean memorizing.
- Always judge a model on data it has not seen.
- If the training score is much better than the test score, the model overfits. If both are bad, it underfits.
