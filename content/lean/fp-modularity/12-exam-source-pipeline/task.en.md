A **source** hands out values one at a time. The class `Source` is its interface: `Source.pull src` is `none` if the source has ended, or `some (x, rest)`: the next value `x` and the source `rest` that is left. The type of the value, `α`, is decided by the type of the source (`outParam`).

The starter has the class, an instance for lists (a list gives its items from the front), and these types, which you turn into sources and use:

- `Steps` is a source that **never ends**: `start`, `start + gap`, `start + 2 * gap`, and so on. The rule (the invariant) is: **`gap` is at least 1**. The constructor `mk` and the fields are `private`.
- `Limit s` has `remaining` and an `inner` source. It gives at most `remaining` values of `inner`.
- `Joined s t` has a `first` and a `second` source. It gives all values of `first`, and then all values of `second`.
- `Zipped s t` has a `left` and a `right` source. It gives pairs `(a, b)`: one value of each. It ends as soon as one of the two has ended.

**Step 1.** `Steps.make? start gap` is `none` if `gap` is `0`, and `some` of the `Steps` otherwise. `instance : Source Steps Nat`: the next value is `start`; the source that is left starts at `start + gap`, with the same `gap`.

**Step 2.** `instance [Source s α] : Source (Limit s) α`: if `remaining` is `0`, the source has ended. Otherwise it gives the next value of `inner`, and the rest has one less `remaining` and the rest of `inner`. If `inner` has ended, `Limit` has ended too.

**Step 3.** `instance [Source s α] [Source t α] : Source (Joined s t) α`: both parts give the same type of value. As long as `first` has values, they are given. When `first` has ended, the values of `second` are given.

**Step 4.** `instance [Source s α] [Source t β] : Source (Zipped s t) (α × β)`: the value is the pair of the next values, and the rest has the rest of both sources.

**Step 5.** Functions that work for **every** source. They may use only `Source.pull`:

- `collect n src` is the list of the first `n` values of `src`, or all of them if `src` has fewer than `n`.
- `sumOf n src` is the sum of the first `n` values (or of all values if there are fewer), for a source of `Nat`.
- `firstWhere? p n src` is the first value `x` with `p x = true` among the first `n` values, and `none` if there is none among them.
- `lengthUpTo n src` is the number of values among the first `n`: `n`, or fewer if `src` ends earlier.

Because `Steps` never ends, a function must never ask for "all" values of a source. That is why each one gets the number `n`.

For example, `collect 3 (Joined.mk [1, 2] (Steps.mk 10 10))` is `[1, 2, 10]`, and `collect 4 (Zipped.mk [1, 2] (Steps.mk 5 5))` is `[(1, 5), (2, 10)]`. In tests, `Steps.mk` builds a source directly; this is possible because everything is in one file.

The examples and hints use `st a g`, which is defined in the tests: it is `Steps.mk a g`, the source with start `a` and gap `g`. You do not have to define it.
