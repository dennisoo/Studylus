In this task you build a small **search tree** in six steps. A search tree is a `Tree` with a rule: for every node, all values in its left subtree are smaller than its value, and all values in its right subtree are bigger. No value appears twice. The rule lets you find a value without looking at the whole tree, and it keeps the values sorted.

```figure
{"type":"tree","alt":"A search tree with 5 at the top. Its left child is 2 with the left child 1. Its right child is 8. Everything left of a node is smaller, everything right of it is bigger.","trees":[{"title":"the search tree after inserting 5, 2, 8, 1","root":[5,[2,1,null],8]}]}
```

The type `Tree` is defined in the starter. Each step uses the earlier ones, so do them in order. You may add helper functions of your own.

**1. `Tree.insert t x`** puts `x` into the search tree `t` and gives the new tree. Into a `leaf`, it makes a node with two empty subtrees. Otherwise compare `x` with the value `v` of the node: a smaller `x` goes into the left subtree, a bigger one into the right subtree, and if `x` is already there, the tree stays as it is. Nothing is changed in place: the result is a new tree that shares the untouched subtrees with the old one.

```lean
#eval (Tree.leaf.insert 2).insert 1
```

Output:

```text
Tree.node (Tree.node (Tree.leaf) 1 (Tree.leaf)) 2 (Tree.leaf)
```

**2. `Tree.contains t x`** says whether `x` is in the search tree. Use the rule: at a node, go only to the side where `x` could be.

**3. `Tree.toList t`** gives the values from left to right. For a search tree, this list is sorted.

**4. `Tree.insertAll t xs`** inserts all numbers of the list `xs` into `t`, the first one first, then the second one, and so on. For `[]` the tree stays as it is.

**5. `Tree.fromList xs`** builds a search tree from a list, starting with the empty tree and using `insertAll`.

**6. `sortedUnique xs`** returns the numbers of `xs` in increasing order, each only once. Use `fromList` and `toList`: the tree does the sorting and throws duplicates away.

```lean
#eval sortedUnique [5, 3, 8, 3, 1, 9, 5]
```

Output:

```text
[1, 3, 5, 8, 9]
```

The tests check every step on its own, so you can see which one is not right yet. Library functions for sorting and removing duplicates are not allowed.
