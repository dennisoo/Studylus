A lamp has a dimmer with **steps from `0` to `10`**. Step `0` is off, step `10` is full light. The rule (the invariant) is: **a `Dimmer` never has more than 10 steps**. The type below keeps its number in a `private` field, and its constructor `mk` is `private` too. In this one file Lean still lets you use `Dimmer.mk`, so the rule only holds if **you** write the functions so that they keep it.

The starter has the type and the names of the functions. Write them:

- `Dimmer.off` is the dimmer at step `0`. `Dimmer.full` is the dimmer at step `10`.
- `Dimmer.ofNat? n` is `some` of the dimmer at step `n` if `n` is at most `10`, and `none` otherwise.
- `Dimmer.clamp n` is the dimmer at step `n`, but at most step `10`: every `n` above `10` gives step `10`.
- `Dimmer.toNat d` is the step of `d`.
- `Dimmer.brighter d k` goes `k` steps up, and stops at step `10`.
- `Dimmer.dimmer d k` goes `k` steps down, and stops at step `0`.
- `Dimmer.toggle d` is `Dimmer.off` if `d` is not at step `0`, and `Dimmer.full` if it is at step `0`.

Use `Dimmer.mk` only where you know that the number is at most `10`. `deriving BEq` gives you `==` for two dimmers.

In the tests, `o.map f` applies the function `f` to the value inside `some`, and leaves `none` as it is. For example, `(Dimmer.ofNat? 4).map Dimmer.toNat` is `some 4`, and `(Dimmer.ofNat? 40).map Dimmer.toNat` is `none`.

```lean
#eval (Dimmer.ofNat? 4).map Dimmer.toNat
#eval (Dimmer.brighter (Dimmer.clamp 8) 5).toNat
#eval (Dimmer.dimmer (Dimmer.clamp 3) 5).toNat
```

show `some 4`, `10` and `0`.
