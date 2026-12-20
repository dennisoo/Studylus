A shop receives orders as JSON text:

```json
{"customer": "Ada", "lines": [{"price": 250, "amount": 2}, {"price": 100, "amount": 1}]}
```

Write `order_total(text)`. It checks the text with Pydantic models and returns the total price: `price * amount`, added up over all lines.

- `customer` is a text, `price` and `amount` are whole numbers. `amount` must be at least `1`.
- A text that contains a whole number, like `"250"`, counts as a whole number too.
- All fields are required. `lines` may be an empty list, then the total is `0`.
- If the text is not valid JSON or breaks one of these rules, return `None`.
