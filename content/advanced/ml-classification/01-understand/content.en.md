## Is it an apple or a pear?

A fruit stand measured eight fruits and wrote down the width, the height, and what each one is. Now a new fruit arrives, 7 cm wide and 8 cm high. Which group does it belong to?

```figure
{"type":"points","alt":"Eight known fruits as points by width and height. Four apples are low and to the right, four pears are high and to the left. A new fruit at width 7 and height 8 lies between them. Dashed lines join it to its three nearest neighbours: one pear and two apples.","caption":"The new fruit looks at its 3 nearest neighbours. Two of them are apples, so it is called an apple.","xLabel":"width in cm","yLabel":"height in cm","x":[3,10],"y":[3,12],"groups":[{"label":"apple","points":[[7,6],[8,7],[8,4],[9,6]]},{"label":"pear","points":[[5,9],[6,11],[4,8],[7,9]]},{"label":"new fruit","points":[[7,8]],"on":true}],"lines":[{"points":[[7,8],[7,9]],"dashed":true},{"points":[[7,8],[8,7]],"dashed":true},{"points":[[7,8],[7,6]],"dashed":true}]}
```

Look at what is close by. Among the three nearest known fruits, one is a pear and two are apples. The majority decides. This idea is called **k nearest neighbours**, and the **k** is the number of neighbours that vote. Predicting a group instead of a number is called **classification**.

## How close is close?

Each fruit is a point, so closeness is a distance on the picture. With one neighbour (k = 1), this new fruit would be a pear, because the pear at 7 and 9 is the closest point. With three it is an apple. A small k follows every single point, a larger k follows the crowd. The right k is something you try out.

## The same in scikit-learn

```python
from sklearn.neighbors import KNeighborsClassifier

sizes = [[7, 6], [8, 7], [8, 4], [9, 6], [5, 9], [6, 11], [4, 8], [7, 9]]
fruit = ["apple", "apple", "apple", "apple", "pear", "pear", "pear", "pear"]
model = KNeighborsClassifier(n_neighbors=3)
model.fit(sizes, fruit)
print(model.classes_)
print(model.predict([[7, 8]]))
print(model.predict_proba([[7, 8]]).round(2))
```

Output:

```text
['apple' 'pear']
['apple']
[[0.67 0.33]]
```

- `X` has one row per fruit and one column per feature, as in regression. The answers `y` are group names now, not numbers.
- `classes_` lists the groups that the model learned, in sorted order. It only exists after `fit`.
- `predict` returns one group per row. `predict_proba` shows how the vote went: two of three neighbours are apples, so 0.67 for apple and 0.33 for pear.

## How good are the answers?

The simplest measure is **accuracy**: the share of right answers. It can be very misleading when one group is rare.

```figure
{"type":"cells","alt":"A table of 100 cases. Of the 2 sick cases, the model found 0 and called 2 healthy. Of the 98 healthy cases, it called all 98 healthy.","caption":"A model that always says healthy is right 98 times out of 100. It never finds a sick case.","rows":[{"label":"actually sick","items":[0,2],"above":["said sick","said healthy"],"on":[0,1]},{"label":"actually healthy","items":[0,98]}]}
```

```python
from sklearn.metrics import accuracy_score, recall_score

actual = [1] * 2 + [0] * 98
predicted = [0] * 100
print(accuracy_score(actual, predicted))
print(recall_score(actual, predicted))
```

Output:

```text
0.98
0.0
```

Here 1 means sick and 0 means healthy. The model says healthy every time. It scores 98 percent and is useless, because it finds none of the sick cases. So we need to look at the kinds of mistakes.

## The confusion matrix

Take 10 mails. Four are spam (1) and six are not (0). A model marks five mails as spam.

```figure
{"type":"cells","alt":"The confusion matrix of 10 mails. Row actual 0: 4 predicted 0, 2 predicted 1. Row actual 1: 1 predicted 0, 3 predicted 1. The 3 correctly found spam mails are highlighted.","caption":"Rows are the real groups, columns are what the model said. This is the layout that scikit-learn prints for the groups 0 and 1.","rows":[{"label":"actual 0","items":[4,2],"above":["predicted 0","predicted 1"],"below":["tn","fp"]},{"label":"actual 1","items":[1,3],"below":["fn","tp"],"on":[1]}]}
```

```python
from sklearn.metrics import confusion_matrix, precision_score, recall_score

actual = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]
predicted = [1, 1, 1, 0, 1, 1, 0, 0, 0, 0]
print(confusion_matrix(actual, predicted))
print(precision_score(actual, predicted))
print(recall_score(actual, predicted))
```

Output:

```text
[[4 2]
 [1 3]]
0.6
0.75
```

- **Rows are the actual groups, columns are the predicted groups.** The groups are sorted, so the first row is group 0.
- For 0 and 1 the four cells are, in this order: true negatives, false positives, false negatives, true positives. A **positive** is the group we look for, here spam.
- **Precision** is `tp / (tp + fp)`: when the model says spam, how often is it right? Here 3 of 5, so 0.6.
- **Recall** is `tp / (tp + fn)`: how many of the real spam mails did it find? Here 3 of 4, so 0.75.

Which one matters depends on the cost. A spam filter that deletes real mails needs high precision. A test for a serious illness needs high recall.

## Be careful

- This model learns nothing during `fit`. It keeps all known points and searches them for the nearest ones each time you ask. That is fine for small data, but slow for very large data.
- With features on very different scales, such as a height in metres and a weight in grams, the large numbers decide the distance. Real data usually has to be scaled first.
- Judge a model with data it has not seen. Here, tiny made-up data only shows the idea.
