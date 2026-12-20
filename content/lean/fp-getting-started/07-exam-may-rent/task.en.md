Write `mayRent age hasLicense isBanned`. A person may rent a car when all three are true: they are at least 18, they have a licence, and they are not banned.

```lean
#eval mayRent 30 true false
#eval mayRent 30 true true
```

These show `true` and `false`.

The result is a `Bool`, so you can build it from comparisons with `&&`, `||` and `!`.
