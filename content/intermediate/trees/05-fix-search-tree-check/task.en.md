`is_search_tree(root)` should return `True` if the tree is a binary search tree, and `False` otherwise. For **every** node, all values in its left subtree must be smaller and all values in its right subtree must be larger. An empty tree is a search tree.

The function below is broken. It accepts this tree, although `10` is to the left of `8`:

```figure
{"type":"tree","alt":"Root 8 with the children 3 and 12. 3 has the right child 10.","trees":[{"root":[8,[3,null,10],12],"on":[10],"labels":{"10":"too big"}}]}
```

Fix it. You may add parameters with default values. The class `Node` is already there. A node has a `value`, a `left` child and a `right` child. A missing child is `None`. Keep the class as it is.
