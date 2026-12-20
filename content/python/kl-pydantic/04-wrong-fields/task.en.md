A form should mark every field that is filled in incorrectly.

1. Complete the model `Order`: `item` is a text with at least 1 character, `amount` is a whole number from `1` to `10`, both included.
2. `wrong_fields(data)` checks the dictionary `data` and returns a list with the names of the wrong fields, in the order of the model. If everything is fine, return `[]`.
