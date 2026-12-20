Write `splitEvenly total people`: it returns `some share` if `total` can be shared among `people` people with nothing left over, and `none` otherwise. Sharing among 0 people is never possible.

```lean
#eval splitEvenly 12 3
#eval splitEvenly 10 3
#eval splitEvenly 5 0
```

These give `some 4`, `none` and `none`.
