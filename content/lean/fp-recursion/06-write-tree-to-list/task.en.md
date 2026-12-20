Write `Tree.toList`, which lists all values of a tree from left to right: first everything in the left subtree, then the value of the node, then everything in the right subtree.

```figure
{"type":"tree","alt":"A tree with 2 at the top, 1 on the left and 3 on the right. Reading from left to right gives 1, 2, 3.","trees":[{"title":"toList gives [1, 2, 3]","root":[2,1,3]}]}
```

```lean
#eval (Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 (Tree.node Tree.leaf 3 Tree.leaf)).toList
#eval Tree.leaf.toList
```

Output:

```text
[1, 2, 3]
[]
```

The type is already defined in the starter. Use one arm for each constructor and a recursive call for each subtree. Appending lists is written `xs ++ ys`.
