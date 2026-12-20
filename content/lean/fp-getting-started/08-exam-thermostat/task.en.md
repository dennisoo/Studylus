A thermostat decides how hard a heater works. Write three functions, each using the one before it.

1. `tempGap target current` is how many degrees the room still has to warm up: the target minus the current temperature. It is an `Int`, because it can be negative when the room is already too warm.
2. `heaterLevel gap` is the heater level, a `Nat`. A gap of 0 or less means level `0` (off). A gap from 1 to 4 means level `1`, from 5 to 9 level `2`, and 10 or more level `3`.
3. `statusText target current` is text like `"18 -> 20: low"`: the current temperature, ` -> `, the target, `: `, and then the word for the level from steps 1 and 2. The words are `"off"`, `"low"`, `"medium"` and `"high"` for levels `0` to `3`.

```lean
#eval tempGap 15 20
#eval heaterLevel 5
#eval statusText 20 (-3)
```

These show `-5`, `2` and `"-3 -> 20: high"`.

Remember that a negative argument needs parentheses, and that `toString` or an `s!` string turns a number into text.
