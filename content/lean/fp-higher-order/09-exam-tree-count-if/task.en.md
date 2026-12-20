The code defines a binary tree with a value in each node, and its fold `Tree.fold`.

Write `countIf p t`: the number of values in the tree `t` for which the predicate `p` is `true`.

```lean
#eval countIf (fun x => x > 2) (Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 3 (Tree.node Tree.leaf 5 Tree.leaf))
```

shows `2`, because `3` and `5` pass the test. For the empty tree `Tree.leaf` the result is `0`. Think about what the leaf and the node have to give back, then use `Tree.fold`, with no `match` and no recursive call of `countIf`.
