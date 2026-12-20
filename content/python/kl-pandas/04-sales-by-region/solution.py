import pandas as pd


def sales_by_region(rows):
    if not rows:
        return {}
    df = pd.DataFrame(rows)
    totals = df.groupby("region")["amount"].sum()
    return {str(region): int(total) for region, total in totals.items()}
