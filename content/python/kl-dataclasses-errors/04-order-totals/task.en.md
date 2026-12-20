Write `summarize_orders(rows)` where each row is `(customer, qty, price)`.

- Model each valid entry with a `@dataclass` (`LineItem`) or process rows directly.
- Skip rows where `qty <= 0` or `price < 0`.
- Return `{customer: total_spend}` summing `qty * price` for each customer with at least one valid order.
