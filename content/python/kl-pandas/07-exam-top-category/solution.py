import pandas as pd


def top_category(rows):
    if not rows:
        return None
    df = pd.DataFrame(rows)
    totals = df.groupby("category")["amount"].sum()
    return min((str(cat) for cat in totals.index), key=lambda cat: (-int(totals[cat]), cat))
