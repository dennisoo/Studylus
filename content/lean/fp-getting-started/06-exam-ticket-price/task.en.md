Write `ticketPrice age isStudent` for a museum:

- children under 6 pay `0`,
- from 6 to 17 years the price is `8`, whether or not they are students,
- from 18 on the price is `15`, but seniors (65 or older) and students pay `10`.

```lean
#eval ticketPrice 4 false
#eval ticketPrice 30 true
```

These show `0` and `10`.
