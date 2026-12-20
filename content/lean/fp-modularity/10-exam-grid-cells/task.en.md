A small game board has **4 rows** (numbered `0` to `3`) and **5 columns** (numbered `0` to `4`). A `Cell` is one square of it. The rule (the invariant) is: **`row` is at most 3 and `col` is at most 4**. The constructor and the fields of `Cell` are `private`, so the only way to make a cell is the function you write in step 1. (In this one file Lean would still let you use `Cell.mk`; keep the rule yourself.)

The starter has the type, the access functions `Cell.row` and `Cell.col`, and the names of the rest. Write:

**Step 1.** `Cell.make? row col` is `some` of the cell if it is on the board, and `none` otherwise.

**Step 2.** `instance : ToString Cell`: the text of a cell is its row and column in brackets with a comma, for example `(1,3)`. No space.

**Step 3.** `instance : Ord Cell`: cells are ordered **row by row**: first by row, and cells in the same row by column. Two cells with the same row and column are equal for `compare`. (You may write `compare` yourself, or ask Lean to derive the instance: for a structure it compares the fields in the order in which they are written.)

**Step 4.** `Cell.step c dr dc` moves the cell `c` by `dr` rows and `dc` columns (both are `Int`, so they can be negative). The result is `none` if the new cell is not on the board. For example, from row `0` a step of `-1` rows leaves the board.

**Step 5.** `Cell.neighbours c` is the list of the cells next to `c` on the board, in this order: **up** (one row less), **down** (one row more), **left** (one column less), **right** (one column more). Only the cells that are on the board are in the list.

**Step 6.** `Cell.distance a b` is the number of single steps (up, down, left or right) between two cells: the difference of the rows plus the difference of the columns, both without a sign. `Int.natAbs` turns an `Int` into its size as a `Nat`: `(-3 : Int).natAbs` is `3`. To work with the numbers as `Int`, use `Int.ofNat n`.

For example `toString (Cell.neighbours c)` for the corner cell `(0,0)` is `[(1,0), (0,1)]`. The examples and hints use two names that are defined in the tests: `cell r c` is `Cell.mk r c`, and `showOpt o` turns an `Option Cell` into an `Option String` with `toString`. The tests use `Cell.mk` also for a cell that is **not** on the board, `cell 12 7`, which is possible because everything is in one file. Your code must still work for such a cell (for example `toString`). You do not have to define the names.
