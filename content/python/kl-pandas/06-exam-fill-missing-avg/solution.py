import pandas as pd


def average_filled_score(rows):
    if not rows:
        return 0.0
    df = pd.DataFrame(rows)
    return round(float(df["score"].fillna(0.0).mean()), 2)
