slope = 3
intercept = 10
hours = [0, 2, 5]
predicted = [slope * hour + intercept for hour in hours]
actual = [12, 16, 20]
errors = [a - p for a, p in zip(actual, predicted)]
print(predicted)
print(errors)
