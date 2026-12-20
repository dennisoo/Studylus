A shop keeps its orders in a list of `Order` values. The code defines the `Order` structure and the function `Order.total o`, the price of one order in cents (`o.qty * o.cents`).

Write three functions. Build each one as a **pipeline** of library functions: `filter` to choose orders, `map` to take one value from each, and a fold to put the values together. Do not write a recursive function and do not use `List.sum`.

1. `expressRevenue os`: the sum of the totals of all orders with `express = true`.
2. `bigOrderItems os`: the names (`item`) of all orders with a total of at least `1000` cents, in the order of the list.
3. `bigUnits os`: the number of units (`qty`) in all orders with a total of at least `1000` cents.

```lean
#eval expressRevenue [{ item := "pen", qty := 10, cents := 50, express := true }]
```

shows `500`. For the empty list the sums are `0` and the list of names is empty. A total of exactly `1000` counts as big.
