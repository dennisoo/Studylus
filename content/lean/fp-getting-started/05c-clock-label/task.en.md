Write `clockLabel`. It turns a number of minutes into the form `hours:minutes`. The minutes part always has two digits. Hours can grow past 24 and are written without padding.

```lean
#eval clockLabel 75
#eval clockLabel 65
#eval clockLabel 0
```

These show `"1:15"`, `"1:05"` and `"0:00"`.

Use `/` for the whole hours and `%` for what is left over. A `let` is a good place to name both. A remainder below 10 needs a `0` in front.
