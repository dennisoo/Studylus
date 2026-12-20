A paint shop mixes colours. A `Colour` has three **channels**, `r`, `g` and `b`, each from `0` to `255`. The rule (the invariant) is: **every channel is at most 255**. The constructor and the fields are `private`, so other code makes colours with the functions of this task. (In this one file Lean would still let you use `Colour.mk`: keep the rule yourself.)

The starter has the type, the access functions `Colour.red`, `Colour.green` and `Colour.blue`, and a class **`Mix`** for things that can be mixed:

- `Mix.mix a b` is the mixture of `a` and `b`.
- `Mix.blend xs` mixes a whole list, one after another from the left: `blend [a, b, c]` is `some (mix (mix a b) c)`, and `blend []` is `none`. This function has a **default** in the class. You do not have to write it.

Write:

**Step 1.** `Colour.make? r g b` is `some` of the colour if all three numbers are at most `255`, and `none` otherwise. `Colour.of r g b` makes a colour too, but a number above `255` is **cut** to `255`.

**Step 2.** `Colour.lighten c k` adds `k` to each channel, and cuts at `255`.

**Step 3.** `instance : ToString Colour`: the text is `rgb(` then the three channels with a comma between them, no spaces, then `)`. For example `rgb(10,20,30)`.

**Step 4.** `instance : Mix Colour`: the mixture of two colours has, for each channel, the **sum of the two numbers divided by 2** (whole-number division, so `(3 + 4) / 2` is `3`).

**Step 5.** `instance [Mix α] : Mix (Option α)`: `none` means "nothing to mix". Mixing `none` with a value gives that value (on either side), `none` with `none` gives `none`, and two values `some x` and `some y` give `some (Mix.mix x y)`.

**Step 6.** `instance [Mix α] [Mix β] : Mix (α × β)`: mix the first parts and the second parts.

**Step 7.** `mixThree a b c` is `Mix.mix (Mix.mix a b) c`, for every type with a `Mix` instance.

For example `toString (Mix.mix (Colour.of 200 0 9) (Colour.of 100 255 4))` is `rgb(150,127,6)`.

The examples and hints use two names that are defined in the tests: `cl r g b` is `Colour.of r g b`, and `tri c` turns a colour into the triple `(red, green, blue)`. You do not have to define them.
