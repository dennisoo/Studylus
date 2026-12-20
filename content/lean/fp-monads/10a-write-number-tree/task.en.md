The code gives you a `State` type with `get`, `set` and `modify`, and a binary tree `Tree α`. A node has a left subtree, a value and a right subtree. `Tree.single x` is a node with the value `x` and two empty subtrees. The task is to replace the values of a tree by numbers, and to carry the counter in a `State` instead of passing it by hand.

In every step the nodes are visited in this order: first the whole **left** subtree, then the **node itself**, then the whole **right** subtree. The empty tree `Tree.leaf` has no node and changes nothing.

**Step 1.** `fresh` is a step with state `Nat`. It returns the current state as its value, and leaves the state one bigger.

**Step 2.** `number t` numbers the nodes of `t` consecutively in the order above, starting with the current state. The result is a tree of the same shape with the numbers instead of the old values, and the state afterwards is the first number that was not used.

**Step 3.** Equal labels should get equal numbers. Here the state is the list of the labels seen so far, and the number of a label is its position in that list (starting with `0`).

- `labelId label` returns the position of `label` in the state. If it is not in the list yet, it is added **at the end**, and the new position is the old length. The state of a label that is already known does not change.
- `numberLabels t` works like `number`, in the same order, but uses `labelId` on the label of every node.

For example, `(number (Tree.node (Tree.single "a") "b" (Tree.single "c"))).run 10` gives the tree with the numbers `10`, `11`, `12` (left, node, right) and the final state `13`. And `numberLabels` of the tree with the labels `"x"`, `"y"`, `"x"` (left, node, right) gives the numbers `0`, `1`, `0` and the final state `["x", "y"]`.

You can write the functions with `do`, with `>>=`, or with `State.mk` directly. The tests use `.run` on the result.
