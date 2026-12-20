## A type that contains itself

Think of a to-do list on paper. It is either empty, or it is one item followed by *the rest of the list*. The rest of the list is again a to-do list: empty, or one item followed by an even shorter rest.

```figure
{"type":"chain","alt":"The list 1, 2, 3 drawn as three cells in a row. Each cell holds an item and an arrow to the next cell. The last arrow ends in the empty list.","chains":[{"label":"1 :: 2 :: 3 :: []","items":[1,2,3]}],"caption":"Each `::` joins one item to the rest of the list. The chain stops at the empty list `[]`."}
```

Notice that the description of "list" uses the word "list". A type can be defined in terms of itself. That is called a **recursive type**, and it is the idea behind almost everything in this topic.

## Our own list type

In the last topic, an `inductive` type listed its shapes, called constructors. A constructor may take a value of the type that is being defined:

```lean
inductive NumList where
  | empty : NumList
  | cons (head : Nat) (tail : NumList) : NumList
  deriving Repr

#eval NumList.cons 1 (NumList.cons 2 NumList.empty)
```

Output:

```text
NumList.cons 1 (NumList.cons 2 (NumList.empty))
```

There are two shapes. `empty` carries nothing. `cons` carries a number, the `head`, and another `NumList`, the `tail`. Every list is built by starting from `empty` and wrapping it in `cons` again and again. The value above is the list with the items 1 and 2.

## Lean's own `List`

Lean has such a type already, and it works for any element type. It is called `List`. Its two constructors are written in a short form:

- `[]` is the empty list, like `empty`.
- `x :: xs` puts `x` in front of the list `xs`, like `cons x xs`. You say "x cons xs".

The list `[1, 2, 3]` is only a short way of writing a chain of `::`:

```lean
#eval 1 :: 2 :: 3 :: []
#eval 1 :: (2 :: (3 :: []))
#eval [1, 2, 3] == 1 :: 2 :: 3 :: []
#eval 0 :: [1, 2]
```

Output:

```text
[1, 2, 3]
[1, 2, 3]
true
[0, 1, 2]
```

The second line has the brackets that the first line leaves out. `::` groups to the right: `1 :: 2 :: 3 :: []` means `1 :: (2 :: (3 :: []))`. This is the only way that makes sense, because the right side of `::` must be a list.

The last line shows how a new first item is added: it is just one more `::`. Nothing is changed, a new list is made and the old list `[1, 2]` is its tail.

```figure
{"type":"chain","alt":"Two lists share their end. The list xs is the cells 1 and 2. The new list 0 :: xs is one extra cell 0 below it, and its arrow points to the first cell of xs. The cells 1 and 2 exist only once.","chains":[{"label":"xs","items":[1,2]},{"label":"0 :: xs","items":[0],"on":[0],"into":0}],"caption":"`0 :: xs` is one new cell. It points to `xs`, the old cells are not copied."}
```

## Putting two lists together: `++`

`::` adds one item in front. To join two whole lists, Lean has `++`, called "append":

```lean
#eval [1, 2] ++ [3, 4]
#eval [1, 2] ++ []
#eval 0 :: [1, 2]
#eval [1, 2] ++ [0]
```

Output:

```text
[1, 2, 3, 4]
[1, 2]
[0, 1, 2]
[1, 2, 0]
```

The last two lines make the same kind of change, but they cost different amounts. `0 :: xs` puts the item in front and only needs one new link, whatever the length of `xs`. `xs ++ [0]` puts the item at the end. A list is a chain you can only enter from the front, so Lean has to walk through the whole of `xs` and rebuild every link. For a long list that is much more work. When you build a list, prefer `::` and use `++` where you really need to join two lists or add at the end.

## Numbers are built the same way

Even `Nat` is a recursive type. A natural number is either `0`, or the successor of a smaller natural number:

```figure
{"type":"cells","alt":"The number 3 drawn as a chain of three successor steps on top of zero.","rows":[{"label":"3 = 2 + 1","items":["0","+ 1","+ 1","+ 1"],"above":["start","","",""],"on":[3]}],"caption":"Start at `0` and add one, three times."}
```

Lean's two constructors for `Nat` are `Nat.zero`, written `0`, and `Nat.succ n`, written `n + 1`. The name `succ` stands for "successor": the number after `n`. In patterns you will write `0` and `n + 1`.

```lean
#eval Nat.succ 3
#eval Nat.succ 3 == 3 + 1
```

Output:

```text
4
true
```

So `Nat` is like a list without items: a chain of `+ 1` that ends at `0`.

## Binary trees

A tree is the same idea with two recursive parts. A tree is either a `leaf` with nothing in it, or a `node` with a value and two smaller trees: the left and the right subtree.

```lean
inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree
  deriving Repr, BEq

#eval Tree.node (Tree.node Tree.leaf 1 Tree.leaf) 2 (Tree.node Tree.leaf 3 Tree.leaf)
```

Output:

```text
Tree.node (Tree.node (Tree.leaf) 1 (Tree.leaf)) 2 (Tree.node (Tree.leaf) 3 (Tree.leaf))
```

The value is the tree with `2` at the top, `1` on its left and `3` on its right. The empty `leaf` trees below them are not drawn:

```figure
{"type":"tree","alt":"A binary tree with 2 at the top, 1 as its left child and 3 as its right child.","trees":[{"title":"node (node leaf 1 leaf) 2 (node leaf 3 leaf)","root":[2,1,3]}]}
```

## The shape of the data tells the shape of the function

Other languages repeat steps with a loop. Here there is no loop. A recursive type has a fixed set of shapes, so a function on it has one case for every shape:

```figure
{"type":"flow","yes":"yes","no":"no","alt":"A list function asks which shape the list has: empty, or an item followed by a rest.","steps":[{"ask":"the list is []","then":"answer directly"},{"ask":"the list is x :: xs","then":"use x and the answer for xs"}]}
```

The second case contains the list `xs` again. It is smaller than the whole list, so the function can be used on it again. The next lesson turns this picture into code.
