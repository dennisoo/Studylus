## Three functions, one shape

`map` and `filter` build a new list. Many functions turn a whole list into a single value instead. Look at three of them:

```lean
def sumList : List Nat -> Nat
  | [] => 0
  | x :: xs => x + sumList xs

def productList : List Nat -> Nat
  | [] => 1
  | x :: xs => x * productList xs

def lengthList {α : Type} : List α -> Nat
  | [] => 0
  | _ :: xs => 1 + lengthList xs

#eval sumList [1, 2, 3]
#eval productList [1, 2, 3]
#eval lengthList ["a", "b", "c"]
```

Output:

```text
6
6
3
```

Again they only differ in two places: the value for the empty list (`0`, `1`, `0`), and how the current element is combined with the result for the rest (`x + ...`, `x * ...`, `1 + ...`). Make both a parameter. The combining step is a function that takes the element and the result for the rest:

```lean
def myFoldr {α β : Type} (f : α -> β -> β) (init : β) : List α -> β
  | [] => init
  | x :: xs => f x (myFoldr f init xs)

#eval myFoldr (fun x acc => x + acc) 0 [1, 2, 3]
#eval myFoldr (fun x acc => x * acc) 1 [1, 2, 3]
#eval myFoldr (fun _ acc => 1 + acc) 0 ["a", "b", "c"]
```

Output:

```text
6
6
3
```

This is `foldr` ("fold from the right"). The start value `init` is the answer for the empty list, so choose it with care: it is `0` for a sum, but `1` for a product.

## Fold replaces `::` and `[]`

A list is built from `::` and `[]`. `[1, 2, 3]` is just short for `1 :: (2 :: (3 :: []))`. What `foldr f init` does is simple: it replaces every `::` by `f` and the `[]` by `init`.

```figure
{"type":"steps","alt":"foldr with plus and 0 on the list 1, 2, 3: replace every :: by + and the [] by 0, which gives 1 + (2 + (3 + 0)), then 6.","steps":[{"text":"List.foldr (· + ·) 0 (1 :: (2 :: (3 :: [])))","mark":"1 :: (2 :: (3 :: []))","note":"the list, written with :: and []"},{"text":"1 + (2 + (3 + 0))","mark":"3 + 0","note":"every :: becomes +, and [] becomes 0"},{"text":"1 + (2 + 3)","mark":"2 + 3"},{"text":"1 + 5"},{"text":"6"}]}
```

The library function is `List.foldr`. Its type:

```text
List.foldr : (α → β → β) → β → List α → β
```

The function gets the element first and the result for the rest second. The list is the last argument, so `xs.foldr f init` works as well.

```lean
#eval List.foldr (fun x acc => x + acc) 0 [1, 2, 3]
#eval [1, 2, 3].foldr (· + ·) 0
#eval [1, 2, 3].foldr (fun x acc => x :: acc) []
```

Output:

```text
6
6
[1, 2, 3]
```

The last line replaces `::` by `::` and `[]` by `[]`. It rebuilds the same list. That is what "replace" means, and also why almost any function that walks over a list once can be built out of it.

## `foldl`: start from the left

`foldr` combines the first element last: the work starts at the end of the list. `foldl` goes the other way. It carries an **accumulator**, the result so far, and starts with `init`. For each element, from the left, it makes a new accumulator.

```text
List.foldl : (α → β → α) → α → List β → α
```

Note the argument order of the function. In `foldl` it gets the accumulator first and the element second. In `foldr` it is the other way round: element first, rest second. This is easy to mix up.

```lean
def myFoldl {α β : Type} (f : α -> β -> α) (acc : α) : List β -> α
  | [] => acc
  | x :: xs => myFoldl f (f acc x) xs

#eval myFoldl (fun acc x => acc + x) 0 [1, 2, 3]
#eval [1, 2, 3].foldl (fun acc x => acc + x) 0
```

Output:

```text
6
6
```

```figure
{"type":"steps","alt":"foldl with plus and 0 on the list 1, 2, 3 gives ((0 + 1) + 2) + 3, then (1 + 2) + 3, then 3 + 3, then 6.","steps":[{"text":"List.foldl (· + ·) 0 [1, 2, 3]","mark":"List.foldl (· + ·) 0 [1, 2, 3]","note":"start with the accumulator 0"},{"text":"((0 + 1) + 2) + 3","mark":"0 + 1","note":"add one element after the other, from the left"},{"text":"(1 + 2) + 3","mark":"1 + 2"},{"text":"3 + 3"},{"text":"6"}]}
```

## When the two differ

For `+` and `*` with their neutral start value, `foldl` and `foldr` give the same answer, only the order of the work differs. For other functions the order is part of the answer. Here are two cases, on `Int` so that subtraction does not stop at `0`:

```lean
#eval List.foldr (· - ·) (0 : Int) [10, 3, 2]
#eval List.foldl (· - ·) (0 : Int) [10, 3, 2]
#eval [1, 2, 3].foldr (fun x acc => x :: acc) []
#eval [1, 2, 3].foldl (fun acc x => x :: acc) []
```

Output:

```text
9
-15
[1, 2, 3]
[3, 2, 1]
```

```figure
{"type":"cells","alt":"foldr and foldl with subtraction on the list 10, 3, 2 starting from 0. foldr works from the right: 10 - (3 - (2 - 0)), then 10 - (3 - 2), then 10 - 1, giving 9. foldl works from the left: ((0 - 10) - 3) - 2, then (-10 - 3) - 2, then -13 - 2, giving -15.","rows":[{"label":"foldr","items":["10 - (3 - (2 - 0))","10 - (3 - 2)","10 - 1","9"],"on":[3],"note":"works from the right end"},{"label":"foldl","items":["((0 - 10) - 3) - 2","(-10 - 3) - 2","-13 - 2","-15"],"on":[3],"note":"works from the left end"}]}
```

- `foldr` gives `10 - (3 - (2 - 0))`, which is `9`.
- `foldl` gives `((0 - 10) - 3) - 2`, which is `-15`.
- With `::`, `foldr` keeps the order. `foldl` puts every new element in front of the ones before it, so the list comes out reversed.

## A fold can carry a state

The accumulator does not have to be a result in the making. It can be a **state** that changes step by step. The list then holds commands, and the function of `foldl` takes the current state and one command and returns the next state.

Take a dial with a current setting and one saved setting, kept as a pair. Turning changes the first number, saving copies it into the second, and restoring copies it back:

```lean
inductive DialEvent where
  | turn (steps : Int)
  | save
  | restore

def dialStep (state : Int × Int) : DialEvent -> Int × Int
  | .turn n => (state.1 + n, state.2)
  | .save => (state.1, state.1)
  | .restore => (state.2, state.2)

#eval [DialEvent.turn 3, .save, .turn (-2), .restore].foldl dialStep (0, 0)
```

Output:

```text
(3, 3)
```

The state goes from `(0, 0)` to `(3, 0)`, `(3, 3)`, `(1, 3)` and `(3, 3)`. No variable changes: every step makes a new pair. So write the function for **one** step first, and let `foldl` run through the list.

## `map` and `filter` are folds

Fold is the general pattern. Even `map` and `filter` can be written with it. The accumulator is the new list for the rest:

```lean
def mapWithFold {α β : Type} (f : α -> β) (xs : List α) : List β :=
  xs.foldr (fun x acc => f x :: acc) []

def filterWithFold {α : Type} (p : α -> Bool) (xs : List α) : List α :=
  xs.foldr (fun x acc => if p x then x :: acc else acc) []

#eval mapWithFold (· * 2) [1, 2, 3]
#eval filterWithFold (· > 1) [1, 2, 3]
```

Output:

```text
[2, 4, 6]
[2, 3]
```

## Derive the fold from the type

Why is the fold of a list built like this? Look at how the type is defined. A list has two constructors, and each one becomes one parameter of `foldr`:

- `[]` has no fields, so it becomes a plain value `init : β`.
- `x :: xs` has an element `x : α` and a rest `xs`. The rest is replaced by its result, a `β`. So it becomes a function `f : α -> β -> β`.

You can do the same for your own type. Here is a binary tree with a value in each node. The `(α : Type)` after the name is a **type parameter**: `Tree` alone is not a type yet, you have to say what the values in the nodes are, like `Tree Nat` or `Tree String`. You have seen this before: `Option Nat` and `List Nat` work the same way, and `α` is just a name, as in `List α`. The constructors in this lesson are written with named fields, as in the last topic. Lean also accepts the arrow form `| node : Tree α -> α -> Tree α -> Tree α` (a constructor is a function that builds a `Tree α`); both forms mean the same.

```lean
inductive Tree (α : Type) where
  | leaf : Tree α
  | node (left : Tree α) (value : α) (right : Tree α) : Tree α
```

Again one parameter for each constructor, and the sub-trees are replaced by their results:

- `leaf` becomes a value `leaf : β`.
- `node left value right` becomes a function `node : β -> α -> β -> β`. It gets the result for the left tree, the value in the node, and the result for the right tree.

```lean
inductive Tree (α : Type) where
  | leaf : Tree α
  | node (left : Tree α) (value : α) (right : Tree α) : Tree α

def Tree.fold {α β : Type} (leaf : β) (node : β -> α -> β -> β) : Tree α -> β
  | .leaf => leaf
  | .node l v r => node (l.fold leaf node) v (r.fold leaf node)
```

The function does nothing else than walk the tree and replace each constructor. Take `g l v r = l + v + r` as the replacement for `node` and `0` for `leaf`. Then `Tree.fold 0 g` computes the sum of the values, and every line below has the same value:

```figure
{"type":"steps","alt":"Tree.fold 0 g applied to a small tree: every leaf becomes 0 and every node becomes g, so the expression turns into g (g 0 1 0) 2 0, then g 1 2 0, then 1 + 2 + 0 and finally 3.","steps":[{"text":"Tree.fold 0 g (node (node leaf 1 leaf) 2 leaf)","mark":"Tree.fold 0 g (node (node leaf 1 leaf) 2 leaf)","note":"fold walks the tree: every leaf gives 0, every node becomes a call of g"},{"text":"g (g 0 1 0) 2 0","mark":"g 0 1 0","note":"the inner node (node leaf 1 leaf) became g 0 1 0"},{"text":"g 1 2 0","mark":"g 1 2 0","note":"g l v r = l + v + r, so g 0 1 0 is 1"},{"text":"1 + 2 + 0","mark":"1 + 2 + 0"},{"text":"3"}]}
```

Now other functions on trees are one-liners. Only the two replacements change:

```lean
inductive Tree (α : Type) where
  | leaf : Tree α
  | node (left : Tree α) (value : α) (right : Tree α) : Tree α

def Tree.fold {α β : Type} (leaf : β) (node : β -> α -> β -> β) : Tree α -> β
  | .leaf => leaf
  | .node l v r => node (l.fold leaf node) v (r.fold leaf node)

def Tree.size {α : Type} (t : Tree α) : Nat :=
  t.fold 0 (fun l _ r => l + 1 + r)

def Tree.sum (t : Tree Nat) : Nat :=
  t.fold 0 (fun l v r => l + v + r)

def Tree.depth {α : Type} (t : Tree α) : Nat :=
  t.fold 0 (fun l _ r => max l r + 1)

def sample : Tree Nat :=
  .node (.node (.node .leaf 1 .leaf) 2 (.node .leaf 3 .leaf)) 4 (.node .leaf 5 .leaf)

#eval sample.size
#eval sample.sum
#eval sample.depth
```

Output:

```text
5
15
3
```

```figure
{"type":"tree","alt":"A tree with root 4, left child 2 with children 1 and 3, and right child 5. The second picture shows the sum of each subtree: 1, 3, 6, 5 and at the root 15.","caption":"`Tree.sum` computes the sum of each subtree from the bottom up. The small text is the result for the tree below that node.","trees":[{"title":"the tree","root":[4,[2,1,3],5]},{"title":"result of sum for each subtree","root":[4,[2,1,3],5],"labels":{"1":"1","3":"3","2":"6","5":"5","4":"15"}}]}
```

The structural recursion from the last topic is a special case of this. Whenever a step only needs the results for the smaller parts, the function is a fold. Once you have the fold, you do not write the recursion again. You only say what a leaf is and what a node does.

## What to take away

- `foldr f init` replaces `::` by `f` and `[]` by `init`: `f 1 (f 2 (f 3 init))`.
- `foldl f init` goes from the left with an accumulator: `f (f (f init 1) 2) 3`. Its function gets the accumulator first, the element second.
- The accumulator of `foldl` can be a state, and the list the commands that change it.
- `init` is the answer for the empty list. For a sum use `0`, for a product `1`.
- To get the fold of your own type: one parameter for each constructor, and every recursive field is replaced by its result.
