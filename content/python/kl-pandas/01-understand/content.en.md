## Filtering and grouping tables

A `DataFrame` organizes tabular data by column name. Select a column with `df["col"]`, keep matching rows with `df[df["col"] >= n]`, and aggregate groups with `.groupby(...)`.

```python
import pandas as pd

df = pd.DataFrame({
    "dept": ["eng", "sales", "eng"],
    "hours": [4, 3, 6],
})
totals = df.groupby("dept")["hours"].sum()
print({str(k): int(v) for k, v in totals.items()})
```

Output:

```text
{'eng': 10, 'sales': 3}
```

```figure
{"type":"cells","alt":"The hours 4 and 6 belong to eng and add up to 10. The hours 3 belong to sales.","rows":[{"label":"`dept`","items":["eng","sales","eng"],"on":[0,2]},{"label":"`hours`","items":[4,3,6],"on":[0,2]},{"label":"sum for eng","items":[10],"on":[0],"note":"4 + 6"},{"label":"sum for sales","items":[3]}]}
```

## Updating values safely under Copy-on-Write

Never write chained indexing such as `df[df["qty"] < 0]["qty"] = 0`: under pandas Copy-on-Write (default in pandas 3), the intermediate slice is a view that leaves `df` unchanged. Always update cells in one step with `.loc[rows, col] = value` or `.assign(...)`.

```python
import pandas as pd

df = pd.DataFrame({"item": ["a", "b"], "qty": [-2, 5]})
df.loc[df["qty"] < 0, "qty"] = 0
print(df["qty"].tolist())
```

Output:

```text
[0, 5]
```
