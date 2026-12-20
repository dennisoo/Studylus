Write `one_hot(values, categories)`. `values` is a list of texts, `categories` is a list of the allowed texts without repeats.

Return a list with one row per value. Each row is a list of `0` and `1` with one entry per category, in the order of `categories`. The entry is `1` where the value equals that category.

A value that is not in `categories` gets a row of only zeros, like `OneHotEncoder(handle_unknown="ignore")` does. An empty `values` gives an empty list.
