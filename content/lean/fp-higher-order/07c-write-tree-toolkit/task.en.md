A binary tree stores a value in each node. The starter code defines the type `Tree` and a list of functions to write. Work from the top to the bottom: **every function after Step 1 must be defined with `Tree.fold` only, with no recursive call of its own and no `match`.** The walk is the job of the fold, you only choose what a leaf gives and what a node does with the results of its two sides.

**Step 1.** Write `Tree.fold leaf node t`. A `leaf` gives the value `leaf`. A `node l v r` gives `node (result for l) v (result for r)`.

**Step 2.** Count and add.
- `Tree.size t`: the number of nodes (`0` for the empty tree).
- `Tree.sum t`: the sum of all values in a `Tree Nat`.
- `Tree.depth t`: the length of the longest path from the root down, counted in nodes. The empty tree has depth `0`, a single node depth `1`.

**Step 3.** `Tree.toList t`: the values in order, first everything on the left, then the value of the node, then everything on the right. For the tree

```figure
{"type": "tree", "alt": "A tree with 4 at the root, 2 and 5 below it, and 1 and 3 below the 2.", "trees": [{"root": [4, [2, 1, 3], 5]}]}
```

the result is `[1, 2, 3, 4, 5]`.

**Step 4.** Results that are trees again. For these two the answer type of the fold is `Tree β`.
- `Tree.map f t`: the same shape, with `f` applied to every value. `f` may change the type of the values.
- `Tree.mirror t`: the left and right sides swapped everywhere, so `toList` of the mirror is the reversed list.

**Step 5.** Search and best value.
- `Tree.any p t`: `true` if at least one value passes the test `p`; `false` for the empty tree.
- `Tree.largest t`: the largest value of a `Tree Nat`, as `some m`, or `none` for the empty tree. Think about what the answer for each side has to be when a side is empty. `o.getD d` helps here: it gives the value inside `o`, or `d` if `o` is `none`, e.g. `(none : Option Nat).getD 3` is `3`.

```lean
#eval (Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 Tree.leaf).depth
```

shows `2`.
