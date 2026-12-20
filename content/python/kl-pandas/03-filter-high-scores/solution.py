import pandas as pd


def top_scorers(rows, threshold):
    if not rows:
        return []
    df = pd.DataFrame(rows)
    filtered = df[df["score"] >= threshold]
    ordered = filtered.sort_values(by=["score", "name"], ascending=[False, True])
    return ordered["name"].tolist()
