import pandas as pd

sizes = pd.Series(["S", "L", "M", "S"])
table = pd.get_dummies(sizes, dtype=int)
print(list(table.columns))
print(table.iloc[1].tolist())
print(table["S"].sum())
