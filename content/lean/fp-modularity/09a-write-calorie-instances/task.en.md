A meal planner counts **energy** in kilocalories (kcal). The class `Calories` says how: `Calories.kcal x` is the energy of `x`. The class also has a **default** function `isLight`, which is `true` when the energy is below `200`. An instance may leave `isLight` out, or replace it.

The starter has the class, the types, and the instance for `Food`:

- `Food` has a name and its energy. 
- `Drink` has an amount in millilitres `ml` and the sugar in grams per 100 ml, `sugar`.
- `Meal α` is a tree: `nothing`, a single `dish x`, or `combo a b`, two meals served together.
- `Twice α` is a double portion of an `α`.

Write the missing instances. Each one uses the instance of its parts, like the instance for `List α` in the lessons: they have the constraint `[Calories α]` (or two constraints).

1. `Calories (List α)`: the sum of the energy of all items. The empty list has `0`. (Write a helper function first.)
2. `Calories (Option α)`: `0` for `none`, the energy of the item for `some`.
3. `Calories (α × β)`: the sum of both parts.
4. `Calories (Meal α)`: `nothing` has `0`, `dish x` the energy of `x`, `combo a b` the sum of both meals. (A helper function with `match` is needed here, too.)
5. `Calories (Twice α)`: **two times** the energy of the item.
6. `Calories Drink`: the energy is `ml * sugar * 4 / 100` (whole-number division). A drink is light only if it has **no sugar** at all (`sugar == 0`), whatever the energy is. So this instance replaces `isLight`.

All other types use the default `isLight`. For example `Calories.kcal [apple, bread]` is `95 + 250 = 345`, and `Calories.isLight [apple]` is `true` while `Calories.isLight [apple, apple, apple]` is `false` (285 is not below 200).

The examples and hints use `cola`, which is defined in the tests: it is `Drink.mk 330 11`, a drink of 330 ml with 11 g of sugar per 100 ml. You do not have to define it.
