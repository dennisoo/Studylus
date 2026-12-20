from sklearn.model_selection import train_test_split

X = [[number] for number in range(7)]
y = [0, 1, 0, 1, 0, 1, 0]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)
print(len(X_train), len(X_test), len(y_train))

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=3, random_state=0)
print(len(X_train), len(X_test))
