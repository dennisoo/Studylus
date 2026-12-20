## Data that branches

Think of the folders on your computer. A folder holds more folders, and each of those can hold even more. There is one starting point, and from there everything branches out. That is a **tree**. In pictures, it grows downwards:

```figure
{"type":"tree","alt":"A tree with root 8. Its children are 3 and 10. 3 has the children 1 and 6, and 10 has the right child 14.","trees":[{"root":[8,[3,1,6],[10,null,14]],"on":[8],"labels":{"1":"leaf","6":"leaf","8":"root","14":"leaf"}}]}
```

- Each value sits in a **node**.
- The node at the top is the **root**, here `8`.
- The nodes directly below a node are its **children**. `3` has the children `1` and `6`.
- A node without children is a **leaf**, here `1`, `6` and `14`.

In a **binary tree**, every node has at most two children, called left and right.

## A tree is made of smaller trees

Cover the root with your thumb. What is left are two smaller trees: one starts at `3`, the other at `10`. These are **subtrees**. That is why recursion fits so well: solve the problem for the left subtree and for the right subtree, then combine the two answers. The empty tree is the base case.

```figure
{"type":"tree","alt":"Without the root 8, two smaller trees are left, one with root 3 and one with root 10.","trees":[{"title":"Left subtree","root":[3,1,6],"on":[3]},{"title":"Right subtree","root":[10,null,14],"on":[10]}]}
```

## Search trees: a rule that saves work

The tree above follows an extra rule. For **every** node, all values in its left subtree are smaller, and all values in its right subtree are larger. This is a **binary search tree**.

To find `6`, compare and pick a side: `6` is smaller than `8`, so go left. `6` is larger than `3`, so go right. Found, without ever looking at `10` or `14`.

```figure
{"type":"tree","alt":"The search for 6 visits 8, 3 and 6. The nodes 10 and 14 are never visited.","caption":"Searching for `6`: the dashed half is ruled out with the very first comparison.","trees":[{"root":[8,[3,1,6],[10,null,14]],"on":[8,3,6],"dim":[10,14],"labels":{"3":"6 > 3","6":"found","8":"6 < 8"}}]}
```

Each step goes down one level and drops a whole subtree. If the tree is **balanced**, so that both sides stay about equally deep, a million values only need about 20 steps: **O(log n)**.

The order of inserting matters. Put `1`, `2`, `3`, `4` one after the other into a simple search tree, and every node only has a right child. The tree is then just a chain, and searching takes **O(n)** again. Many real-world trees rearrange themselves to stay balanced.

```figure
{"type":"tree","alt":"The same four values as a balanced tree with three levels and as a chain with four levels.","trees":[{"title":"Balanced: 3 levels","root":[2,1,[3,null,4]]},{"title":"Chain: 4 levels","root":[1,null,[2,null,[3,null,4]]]}]}
```

## Two ways to walk through a tree

- **Depth first:** follow one branch to the end before starting the next. Recursion does this naturally. If you visit the left subtree, then the node, then the right subtree, a search tree gives its values in sorted order.
- **Breadth first:** visit level by level, from top to bottom. This uses a queue.

```figure
{"type":"tree","alt":"Visiting left, node, right gives the order 1, 3, 6, 8, 10, 14. Visiting level by level gives 8, 3, 10, 1, 6, 14.","caption":"The small text shows when each node is visited.","trees":[{"title":"Depth first: left, node, right","root":[8,[3,1,6],[10,null,14]],"labels":{"1":"1st","3":"2nd","6":"3rd","8":"4th","10":"5th","14":"6th"}},{"title":"Breadth first: level by level","root":[8,[3,1,6],[10,null,14]],"labels":{"1":"4th","3":"2nd","6":"5th","8":"1st","10":"3rd","14":"6th"}}]}
```
