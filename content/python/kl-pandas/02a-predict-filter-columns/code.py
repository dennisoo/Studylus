import pandas as pd

df = pd.DataFrame({"item": ["a", "b", "c"], "qty": [2, 5, 1]})
big = df[df["qty"] >= 2]
print(big["item"].tolist())
