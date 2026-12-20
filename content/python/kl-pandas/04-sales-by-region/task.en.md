Write `sales_by_region(rows)` where `rows` is a list of `{"region": str, "amount": int}` dictionaries.

Aggregate with `df.groupby("region")["amount"].sum()` and return a dictionary mapping each region (`str`) to its total sales (`int`). Return `{}` when `rows` is empty.
