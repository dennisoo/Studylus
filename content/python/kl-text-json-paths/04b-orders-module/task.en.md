This exercise has three files. Use the tabs above the editor to switch between them.

- `orders.json` is the data. It is read-only: a list of orders, each with an `"id"`, a `"customer"` and an `"amount"`.
- `orders.py` is a module you edit. Write `load_orders(path)` there: it reads the JSON file at `path` (a `str` or a `Path`) and returns the orders as a list of dicts.
- `main.py` is the file you edit to finish. It already starts with `import orders`. Write `totals_per_customer(path="orders.json")` there: it returns a dict that maps each customer to the sum of their amounts. Get the orders from `orders.load_orders(path)`.

A customer with several orders appears once. Amounts can be `0` or negative (a refund), and such a customer still appears in the result. A file that holds an empty list (`[]`) gives an empty dict.
