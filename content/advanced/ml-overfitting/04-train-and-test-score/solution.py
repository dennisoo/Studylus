from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier


def train_and_test_score(X, y, depth):
    parts = train_test_split(X, y, test_size=0.25, random_state=0)
    X_train, X_test, y_train, y_test = parts
    model = DecisionTreeClassifier(max_depth=depth, random_state=0)
    model.fit(X_train, y_train)
    train_score = model.score(X_train, y_train)
    test_score = model.score(X_test, y_test)
    return round(float(train_score), 2), round(float(test_score), 2)
