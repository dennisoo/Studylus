import pandas as pd


def clamp_negative_qty(rows):
    if not rows:
        return []
    df = pd.DataFrame(rows)
    df.loc[df["qty"] < 0, "qty"] = 0
    return df["qty"].tolist()
