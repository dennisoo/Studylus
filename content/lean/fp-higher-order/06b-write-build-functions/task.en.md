Three small functions, each one **returns a function**. Work through them in order, the later ones can use the earlier ones.

1. `adder n` is the function that adds `n` to its argument: `adder 5 10` is `15`.
2. `repeatFn n f` is the function that applies `f` exactly `n` times: `repeatFn 3 (fun x => x * 2) 1` is `8`, and `repeatFn 0 f x` is just `x`.
3. `pipeline fs` is the function that runs a whole list of functions one after the other, the first function of the list first: `pipeline [adder 1, fun x => x * 2] 5` is `12`, because `(5 + 1) * 2 = 12`. `pipeline []` changes nothing.

```lean
#eval (repeatFn 3 (fun x => x * 2)) 1
#eval pipeline [adder 1, fun x => x * 2] 5
```

show `8` and `12`. The function types are in the starter code. Do not use `Nat.repeat` or `Nat.iterate`.
