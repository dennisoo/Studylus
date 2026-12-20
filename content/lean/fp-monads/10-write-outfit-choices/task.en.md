You plan outfits and luggage. Every question has the same shape: there are several choices, and the answer is the list of **all** combinations that follow the rules. The code gives you the types, and a `Monad` instance for `List`: `pure x` is the list `[x]`, and `bind` runs the rest of the code once for every element and joins the lists. With it, a `do` block over lists reads like nested loops: `let t <- tops` means "for every `t` in `tops`", and the last line says what one result looks like. A branch that has no result is the empty list `[]`.

The order of the results is part of the task. It is the order in which nested loops would produce them: the first choice is the outer loop, the later ones are inside, and every list is read from the front.

**Step 1.** `pairs tops bottoms` returns the names `(top, bottom)` of every combination of a top and a bottom whose colours are **different**. Tops are the outer choice.

**Step 2.** A `Top` knows which jackets go with it. `withJacket tops bottoms` returns `(top name, jacket, bottom)` for every top, every jacket of **that** top, and every bottom (bottoms are plain names here). The order is: top, then jacket, then bottom. A top without jackets gives no result.

**Step 3.** `packings limit items` returns every way to pack some of the items. An item is a pair of name and weight. The total weight of a selection has to be **at most** `limit`. A selection is a list of names in the order of `items`. The order of the results: for each item in turn, the selections that contain it come before the selections that do not. The empty selection is always allowed and comes last. A weight of `0` is allowed.

For example, with the limit `5` and the items `("tent", 3)`, `("stove", 2)`, `("map", 1)` the result is these seven selections, in this order:
`["tent", "stove"]`, `["tent", "map"]`, `["tent"]`, `["stove", "map"]`, `["stove"]`, `["map"]`, `[]`.

Hint on the shape of step 3: the function calls itself for the rest of the items, with less room left when an item is taken.
