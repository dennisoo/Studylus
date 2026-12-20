## A fair share

Four friends have 2, 3, 4, and 7 marbles. They put everything on one pile and share it out fairly. Each gets the same number: 16 marbles divided by 4 friends is 4 marbles each. This number is the **mean**, written $\bar{x}$ (say "x bar"):

```math
\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n} = \frac{1}{n}\sum_{i=1}^{n} x_i
```

Here $x_1, \dots, x_n$ are the $n$ values, and $\sum$ ("sum") means "add up": $\sum_{i=1}^{n} x_i$ is $x_1 + x_2 + \dots + x_n$. For the marbles: $\bar{x} = \frac{2 + 3 + 4 + 7}{4} = 4$.

```figure
{"type":"points","alt":"Four friends as points on a number line of marbles: 2, 3, 4, and 7 marbles, each at its own height. A vertical line marks the mean at 4. Dashed lines show the distance of each friend to the mean: 2 to the left, 1 to the left, 0, and 3 to the right.","caption":"The mean is the balance point. The distances to the left ($2 + 1 = 3$) are as long together as the distance to the right (3).","xLabel":"marbles","yLabel":"friend","x":[0,9],"y":[0,5],"groups":[{"label":"friends","points":[[2,1],[3,2],[4,3],[7,4]]}],"lines":[{"label":"mean","points":[[4,0],[4,5]],"on":true},{"points":[[2,1],[4,1]],"dashed":true},{"points":[[3,2],[4,2]],"dashed":true},{"points":[[7,4],[4,4]],"dashed":true}]}
```

Think of the numbers as weights on a ruler. The mean is the point where the ruler stays level. That is why the distances to the mean always add up to zero.

## The middle value

The mean has a weakness. Five friends need 4, 6, 6, 8, and 36 minutes to get to school. The mean is 12 minutes, but nobody needs about 12 minutes. One long way pulls it up.

The **median** is the middle value of the sorted list. It ignores how far the values are away, it only looks at their order.

```figure
{"type":"cells","alt":"Two sorted rows. The first row has five values: 4, 6, 6, 8, 36. The third value, 6, is highlighted as the median. The second row has four values: 1, 3, 5, 9. The two middle values, 3 and 5, are highlighted, and the median is their mean, 4.","caption":"With an odd count there is one middle value. With an even count there are two, and the median is their mean.","rows":[{"label":"5 values","items":[4,6,6,8,36],"above":[1,2,3,4,5],"on":[2]},{"label":"4 values","items":[1,3,5,9],"above":[1,2,3,4],"on":[1,2]}]}
```

Now compare the two numbers for the school ways:

```figure
{"type":"points","alt":"Five friends as points on a number line of minutes: 4, 6, 6, 8, and 36. The median line is at 6 minutes, in the middle of the group. The mean line is at 12 minutes, far from most friends.","caption":"The mean is pulled towards the far value. The median stays in the middle of the group.","xLabel":"minutes to school","yLabel":"friend","x":[0,40],"y":[0,6],"groups":[{"label":"friends","points":[[4,1],[6,2],[6,3],[8,4],[36,5]]}],"lines":[{"label":"median","points":[[6,0],[6,6]],"on":true},{"label":"mean","points":[[12,0],[12,6]],"dashed":true}]}
```

A value that is far away from all the others is an **outlier**. Replace 36 by 8 and the mean falls to 6.4, while the median stays 6. This is why people say that the median is **robust** against outliers.

Here is the median in code. You need to sort first, and an even count needs the mean of two values:

```python
def median(values):
    ordered = sorted(values)
    middle = len(ordered) // 2
    if len(ordered) % 2 == 1:
        return ordered[middle]
    return (ordered[middle - 1] + ordered[middle]) / 2


print(median([4, 6, 6, 8, 36]))
print(median([1, 3, 5, 9]))
```

Output:

```text
6
4.0
```

`sorted` makes a new list. `values.sort()` would change the list of the caller, which is a nasty surprise.

## How far apart are the values?

Two classes both have a mean of 5 points, but in one class everybody has 5, and in the other half have 1 and half have 9. The mean cannot tell them apart. We need a number for the **spread**.

The simplest one is the **range**: largest minus smallest value. But it only looks at two values, so one outlier ruins it.

A better idea is to look at the distance of **every** value to the mean:

```figure
{"type":"points","alt":"Eight friends as points on a number line: 2, 4, 4, 4, 5, 5, 7, and 9. A vertical line marks the mean at 5. A dashed line connects each point to the mean. The longest dashed lines belong to 2 and 9.","caption":"The dashed lines are the distances to the mean. A spread number should sum them up in some way.","xLabel":"value","yLabel":"friend","x":[0,10],"y":[0,9],"groups":[{"label":"values","points":[[2,1],[4,2],[4,3],[4,4],[5,5],[5,6],[7,7],[9,8]]}],"lines":[{"label":"mean","points":[[5,0],[5,9]],"on":true},{"points":[[2,1],[5,1]],"dashed":true},{"points":[[4,2],[5,2]],"dashed":true},{"points":[[4,3],[5,3]],"dashed":true},{"points":[[4,4],[5,4]],"dashed":true},{"points":[[7,7],[5,7]],"dashed":true},{"points":[[9,8],[5,8]],"dashed":true}]}
```

Adding the distances does not work: left and right cancel out. So we square them, just like the errors in regression. The mean of the squared distances is the **variance**, written $\sigma^2$ ("sigma squared"). Its square root is the **standard deviation** $\sigma$:

```math
\sigma^2 = \frac{1}{n}\sum_{i=1}^{n} (x_i - \bar{x})^2, \qquad \sigma = \sqrt{\sigma^2}
```

$x_i - \bar{x}$ is the distance of value $i$ to the mean. It is in the same unit as the data (marbles, minutes, points), and the variance is not, because it is squared.

For the eight values the squared distances are 9, 1, 1, 1, 0, 0, 4, and 16. They add up to 32. Divided by 8, the variance is $\sigma^2 = 32 / 8 = 4$, and the standard deviation is $\sigma = \sqrt{4} = 2$.

## Divide by $n$ or by $n - 1$?

We divided by the count $n$. This is the **population** variance: use it when your list is **all** the values you care about.

If your list is only a **sample** from a bigger group, and you want to guess the spread of the group, you divide by $n - 1$. This is the **sample variance**, often written $s^2$:

```math
s^2 = \frac{1}{n - 1}\sum_{i=1}^{n} (x_i - \bar{x})^2
```

The reason: the mean was computed from the same values, so the values are always a bit closer to it than to the true mean of the group. Dividing by a smaller number makes up for that. For the eight values this gives $32 / 7 \approx 4.57$.

For a long list the difference is tiny. Libraries disagree about the default, so check it:

- Python `statistics.pvariance` and `pstdev` divide by $n$. `variance` and `stdev` divide by $n - 1$.
- NumPy's `np.std` and scikit-learn's `StandardScaler` divide by $n$. pandas' `.std()` divides by $n - 1$.

In this app we divide by $n$, like `StandardScaler`, unless an exercise says otherwise.

## Standardizing

How unusual is a value? Measure its distance to the mean **in standard deviations**. This is the **z-score**:

```math
z = \frac{x - \bar{x}}{\sigma}
```

For the value 9 in the picture below: $z = \frac{9 - 5}{2} = 2$.

```figure
{"type":"cells","alt":"The eight values 2, 4, 4, 4, 5, 5, 7, 9 and below each one its z-score: -1.5, -0.5, -0.5, -0.5, 0, 0, 1, 2. The value 9 with the z-score 2 is highlighted.","caption":"The mean is $\\bar{x} = 5$ and the standard deviation is $\\sigma = 2$. So 9 is two standard deviations above the mean, and 2 is one and a half below.","rows":[{"label":"values","items":[2,4,4,4,5,5,7,9],"below":[-1.5,-0.5,-0.5,-0.5,0,0,1,2],"on":[7]}]}
```

After this step the new numbers always have the mean 0 and the standard deviation 1, whatever the unit was. Heights in centimetres and weights in kilograms become comparable. This is what **standardizing** does before a model compares distances.

If all values are equal, the standard deviation is $\sigma = 0$, and you cannot divide by it.

## The same in code

Click **Explore step by step** and watch each line of the picture happen:

```python
values = [2, 4, 4, 4, 5, 5, 7, 9]
mean = sum(values) / len(values)
distances = [value - mean for value in values]
squares = [distance**2 for distance in distances]
variance = sum(squares) / len(values)
spread = variance**0.5
z_scores = [distance / spread for distance in distances]
print(mean, variance, spread)
print(z_scores)
```

Output:

```text
5.0 4.0 2.0
[-1.5, -0.5, -0.5, -0.5, 0.0, 0.0, 1.0, 2.0]
```

## The ready-made version

Python's `statistics` module has all of this. The functions keep whole numbers whole when the result is exact, so you may see `5` and not `5.0`:

```python
from statistics import mean, median, pstdev, pvariance

values = [2, 4, 4, 4, 5, 5, 7, 9]
print(mean(values), median(values))
print(pvariance(values), pstdev(values))
```

Output:

```text
5 4.5
4 2.0
```

An empty list has no mean. `statistics` raises a `StatisticsError` for it, which is a kind of `ValueError`. In the exercises you write the functions yourself and raise a `ValueError` for an empty list, so that the learning does not hide behind the module.
