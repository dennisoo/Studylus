## More than one thing to carry

Sometimes one accumulator is not enough. The answer for the rest of the list needs two values at once. The recipe stays the same: one extra argument for each value, and one sentence that says what each of them means.

## Fast Fibonacci: two neighbours

The slow `fib` of lesson 1 makes two calls and solves the same problem again and again. The fast version walks along the sequence and carries two neighbouring numbers `a` and `b`. Each step moves one place to the right: the new pair is `b` and `a + b`.

The sentence: "`fibGo a b n` is the number that stands `n` places to the right of `a` in the sequence in which `b` follows `a`." For `a = 0` and `b = 1`, this sequence is `0, 1, 1, 2, 3, 5, 8, ...`, the Fibonacci numbers, so `fib n = fibGo 0 1 n`.

```figure
{"type":"steps","alt":"The call fibGo with 0, 1 and 5 is rewritten five times. In each step the pair of neighbours moves one place along the sequence and the counter goes down by one. After five steps the counter is 0 and the answer is the first number of the pair, 5.","steps":[{"text":"fibGo 0 1 5","mark":"fibGo 0 1 5","note":"start: a = 0, b = 1"},{"text":"fibGo 1 1 4","mark":"fibGo 1 1 4","note":"new pair: (b, a + b) = (1, 0 + 1)"},{"text":"fibGo 1 2 3","mark":"fibGo 1 2 3","note":"(1, 1 + 1)"},{"text":"fibGo 2 3 2","mark":"fibGo 2 3 2","note":"(2, 1 + 2)"},{"text":"fibGo 3 5 1","mark":"fibGo 3 5 1","note":"(3, 2 + 3)"},{"text":"fibGo 5 8 0","mark":"fibGo 5 8 0","note":"(5, 3 + 5), and the counter is 0: the answer is a"},{"text":"5"}],"caption":"Five steps for fib 5. Every step is one call, nothing is calculated twice."}
```

```lean
def fibGo (a b : Nat) : Nat -> Nat
  | 0 => a
  | n + 1 => fibGo b (a + b) n

def fib (n : Nat) : Nat :=
  fibGo 0 1 n

#eval fib 10
#eval fib 100
```

Output:

```text
55
354224848179261915075
```

`fib 100` has 21 digits: Lean's `Nat` has no upper limit. The slow version would need more calls for it than we can count in a lifetime. The accumulator version makes `n` calls. Here the recursion is on the number `n`: the arm `n + 1` takes one off, and Lean accepts it because the number gets smaller.

## Minimum and maximum in one pass

Another example for two values: the smallest and the largest number of a list in one walk. The sentence: "`minMaxGo lo hi xs` is the pair (smallest, largest) of the numbers `lo`, `hi` and all of `xs`." The start values are **not** `0`: for the smallest, `0` would win against every list of positive numbers. Use the first item of the list for both, and a list without items has no answer, so we return `Option`:

```lean
def minMaxGo (lo hi : Nat) : List Nat -> Prod Nat Nat
  | [] => (lo, hi)
  | x :: xs => minMaxGo (min lo x) (max hi x) xs

def minMax : List Nat -> Option (Prod Nat Nat)
  | [] => none
  | x :: xs => some (minMaxGo x x xs)

#eval minMax [5, 3, 9, 4]
#eval minMax []
```

Output:

```text
some (3, 9)
none
```

Here the sentence tells you the start: the first item is the best you have seen so far, for both. The functions `min` and `max` give the smaller and the larger of two numbers.

## Separate arguments or one pair?

You can also carry the two values as **one** accumulator, a pair or a `structure`. Then the helper has one argument of that type. Separate arguments are easier to read when there are two or three. A `structure` with names is better when there are more, and you update it with `{ s with ... }` (the update syntax that makes a copy with some fields changed):

```lean
structure Totals where
  count : Nat
  total : Nat
  deriving Repr

def totalsGo (s : Totals) : List Nat -> Totals
  | [] => s
  | x :: xs => totalsGo { s with count := s.count + 1, total := s.total + x } xs

#eval totalsGo { count := 0, total := 0 } [4, 8, 6]
```

Output:

```text
{ count := 3, total := 18 }
```

The state of the whole walk is in one value, and every step makes a new value from the old one: nothing is changed in place. The same pattern carries a bigger state later in the exercises.

## Trees: no `++` needed

A binary tree has two sides, so a function on it makes two recursive calls. The natural `toList` puts the left list, the value and the right list together with `++`:

```lean
inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree

def Tree.toList : Tree -> List Nat
  | .leaf => []
  | .node l v r => l.toList ++ v :: r.toList

def t : Tree := .node (.node .leaf 1 .leaf) 2 (.node (.node .leaf 3 .leaf) 4 .leaf)

#eval t.toList
```

Output:

```text
[1, 2, 3, 4]
```

```figure
{"type":"tree","alt":"A tree with 2 at the root. Its left child is 1. Its right child is 4, which has the left child 3.","caption":"The tree t. Read from the left to the right: 1, 2, 3, 4.","trees":[{"root":[2,1,[4,3,null]]}]}
```

The `++` walks through the whole left list at every node. For a tree that leans to the left, with `n` nodes in a chain, the left lists are `0, 1, 2, ..., n - 1` items long, and the total is again `0 + 1 + ... + (n - 1)`: quadratic, like the slow reverse. We can count it the same way: `l.size` is the number of nodes on the left, and that many cells are walked at this node:

```lean
inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree

def Tree.size : Tree -> Nat
  | .leaf => 0
  | .node l _ r => l.size + 1 + r.size

def Tree.cost : Tree -> Nat
  | .leaf => 0
  | .node l _ r => l.cost + l.size + r.cost

def leftChain : Nat -> Tree
  | 0 => .leaf
  | n + 1 => .node (leftChain n) n .leaf

def rightChain : Nat -> Tree
  | 0 => .leaf
  | n + 1 => .node .leaf n (rightChain n)

#eval (leftChain 100).cost
#eval (rightChain 100).cost
```

Output:

```text
4950
0
```

A chain to the left costs `4950` cells, a chain to the right nothing (the left list is empty everywhere). The cost depends on the shape.

## An accumulator for the rest

We can leave out `++` with the same idea as the fast reverse: carry **the part of the answer that comes after this tree**. The helper `t.onto rest` returns "the values of `t` in order, followed by `rest`". The sentence is `t.onto rest = t.toList ++ rest`: the extra argument `rest` is the accumulator.

- Base case: for a `leaf` the list of values is empty, so the answer is `rest`.
- For `node l v r`, the order is: everything of `l`, then `v`, then everything of `r`, then `rest`. We build it from the back. First `r.onto rest` gives the right side followed by `rest`. Then `v` goes in front of it. That whole list is the `rest` for the left side.

```lean
inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree

def Tree.onto (t : Tree) (rest : List Nat) : List Nat :=
  match t with
  | .leaf => rest
  | .node l v r => l.onto (v :: r.onto rest)

def t : Tree := .node (.node .leaf 1 .leaf) 2 (.node (.node .leaf 3 .leaf) 4 .leaf)

#eval t.onto []
#eval t.onto [99]
```

Output:

```text
[1, 2, 3, 4]
[1, 2, 3, 4, 99]
```

The second call shows the meaning of `rest`: `[99]` is placed after the values of the tree. Here is the call for a three-node tree, in the order in which Lean works. The argument `r.onto rest` is worked out first:

```figure
{"type":"steps","alt":"The call onto for a tree with 2 at the root and the leaves 1 and 3 is rewritten step by step. First the right side is worked out and gives 3 followed by the rest. Then 2 is put in front. Then the left side is worked out with this list as its rest and gives 1, 2, 3.","steps":[{"text":"onto (node (node leaf 1 leaf) 2 (node leaf 3 leaf)) []","mark":"onto (node (node leaf 1 leaf) 2 (node leaf 3 leaf)) []","note":"unfold the arm: l is the left tree, v = 2, r is the right tree"},{"text":"onto (node leaf 1 leaf) (2 :: onto (node leaf 3 leaf) [])","mark":"onto (node leaf 3 leaf) []","note":"the argument first: the right side, with the rest []"},{"text":"onto (node leaf 1 leaf) (2 :: [3])","mark":"2 :: [3]","note":"the right side gave [3]: 2 goes in front"},{"text":"onto (node leaf 1 leaf) [2, 3]","mark":"onto (node leaf 1 leaf) [2, 3]","note":"now the left side, with the rest [2, 3]: unfold again, v = 1"},{"text":"onto leaf (1 :: onto leaf [2, 3])","mark":"onto leaf [2, 3]","note":"a leaf gives its rest: [2, 3]"},{"text":"onto leaf (1 :: [2, 3])","mark":"1 :: [2, 3]","note":"1 goes in front"},{"text":"onto leaf [1, 2, 3]","mark":"onto leaf [1, 2, 3]","note":"a leaf gives its rest"},{"text":"[1, 2, 3]"}],"caption":"The values are placed from the right to the left, always in front of what is already done."}
```

Is this function tail recursive? Only half. The call for the left side `l.onto (...)` is the last thing, so it is a tail call: a long chain of nodes to the left is no problem. The call `r.onto rest` is an argument of another call and has to finish first, so it waits. Only the calls on the right side pile up. We checked it: a chain of 200000 nodes to the left works, a chain to the right of the same length stops with the deep recursion message. That is fine: the main gain is that there is no `++` any more, so the work is the same as the size of the tree, and the shape no longer matters.

## How to think about it

- Write one sentence for each accumulator.
- Start values come from the sentence: the first item for min and max, `0` and `1` for the Fibonacci neighbours.
- When you do not know what to carry in a tree, ask "what comes after this part of the answer?". That is the accumulator.

## What to take away

- Several accumulators are several extra arguments, or one `structure`. Each one has its own sentence.
- Fast Fibonacci carries two neighbours and needs `n` steps instead of exponentially many.
- `xs ++ ys` in a recursive function is a warning: it can make the function quadratic.
- For trees, an accumulator for "the rest of the answer" replaces `++`. The function is not tail recursive on both sides, and that is fine.
