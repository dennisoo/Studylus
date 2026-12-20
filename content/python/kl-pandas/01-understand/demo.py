import pandas as pd

df = pd.DataFrame({
    "name": ["Ada", "Ben", "Kai"],
    "dept": ["eng", "sales", "eng"],
    "score": [90, 75, 85],
})
passed = df[df["score"] >= 80]
totals = df.groupby("dept")["score"].sum()
print(passed["name"].tolist(), int(totals["eng"]))
