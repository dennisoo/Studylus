from sklearn.metrics import confusion_matrix, recall_score

actual = [1, 0, 1, 1, 0, 0, 1]
predicted = [1, 0, 0, 1, 1, 0, 0]
print(confusion_matrix(actual, predicted))
print(round(recall_score(actual, predicted), 2))
