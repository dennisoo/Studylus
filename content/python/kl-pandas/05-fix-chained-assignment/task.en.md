`clamp_negative_qty(rows)` builds a `DataFrame` from `rows` (`{"item": str, "qty": int}`), should replace any negative `qty` with `0`, and return `df["qty"].tolist()`.

Under pandas Copy-on-Write, the chained assignment `df[df["qty"] < 0]["qty"] = 0` leaves `df` unchanged. Fix it using `.loc[...]`.
