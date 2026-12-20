Write `average_filled_score(rows)` where `rows` is a list of `{"name": str, "score": float | None}` dictionaries.

Replace missing (`None` / `NaN`) scores with `0.0`, compute the arithmetic mean across **all** rows rounded to 2 decimal places (`round(float(...), 2)`), and return `0.0` when `rows` is empty.
