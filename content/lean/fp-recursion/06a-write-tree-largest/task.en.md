Write `Tree.largest`, which finds the biggest value stored anywhere in a tree. The tree is **not** sorted, so the biggest value can be in any node.

An empty tree has no values at all, so there is no biggest one. That is why the result is an `Option Nat`: `none` for a `leaf`, and `some m` when `m` is the biggest value. This also means that `0` is never mistaken for "nothing there".

```figure
{"type":"tree","alt":"A tree with 4 at the top, 9 as its left child, which has the child 2 on its left, and 6 as its right child. The biggest value is 9.","trees":[{"title":"largest gives some 9","root":[4,[9,2,null],6],"on":[9]}]}
```

```lean
#eval (Tree.node (Tree.node (Tree.node Tree.leaf 2 Tree.leaf) 9 Tree.leaf) 4 (Tree.node Tree.leaf 6 Tree.leaf)).largest
#eval Tree.leaf.largest
```

Output:

```text
some 9
none
```

The type is already defined in the starter. For a `node` you have three candidates: the value of the node, and the biggest value of each subtree, if the subtree has one. Both recursive calls give an `Option Nat`, so take them apart with a `match` on both results together, as in the lesson on two arguments.
