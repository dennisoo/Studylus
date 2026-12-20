Write `top_scorers(rows, threshold)` where `rows` is a list of `{"name": str, "score": int}` dictionaries.

Build a `DataFrame`, keep rows with `score >= threshold`, sort by **highest `score` first** and **`name` ascending** for ties, and return the matching names as a Python `list[str]`. Return `[]` when `rows` is empty or nothing matches.
