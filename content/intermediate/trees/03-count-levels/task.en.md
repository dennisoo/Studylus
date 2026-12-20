Write `count_levels(root)`. It returns how many levels a binary tree has. `root` is the top node, or `None` for an empty tree.

The root is on the first level, its children are on the second level, and so on. An empty tree has `0` levels, and a single node has `1`.

```figure
{"type":"tree","alt":"Root 5 with the children 2 and 9. 9 has the left child 7. The tree has 3 levels.","caption":"This tree has 3 levels.","trees":[{"root":[5,2,[9,7,null]]}]}
```

The class `Node` is already there. A node has a `value`, a `left` child and a `right` child. A missing child is `None`. Keep the class as it is.
