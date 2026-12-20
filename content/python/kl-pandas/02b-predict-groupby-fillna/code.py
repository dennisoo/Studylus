import pandas as pd

df = pd.DataFrame({"team": ["red", "blue", "red"], "pts": [10, None, 5]})
clean = df["pts"].fillna(0).astype(int)
df = df.assign(pts=clean)
print([int(v) for v in df.groupby("team")["pts"].sum().loc[["blue", "red"]]])
