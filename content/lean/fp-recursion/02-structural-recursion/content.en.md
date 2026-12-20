## One arm per constructor

A recursive type has a fixed list of shapes. A function on it asks which shape it got and has one arm for each. For `List Nat` the shapes are `[]` and `x :: xs`:

```lean
def sumList : List Nat -> Nat
  | [] => 0
  | x :: xs => x + sumList xs

#eval sumList [4, 5, 6]
#eval sumList []
```

Output:

```text
15
0
```

`def sumList : List Nat -> Nat` followed by arms is a short form: the function takes one argument, and each line `| pattern => result` says what to do when the argument has that shape. The pattern `x :: xs` takes the list apart and names its two parts: the first item `x` and the rest `xs`.

```figure
{"type":"chain","alt":"The list 4, 5, 6 as three cells. The first cell, 4, is marked as x. The rest, the cells 5 and 6 and the end of the list, is xs.","chains":[{"label":"4 :: 5 :: 6 :: []","items":[4,5,6],"on":[0]}],"caption":"For `x :: xs`, the marked cell is `x`. Everything the arrow leads to is `xs`."}
```

In the second arm the function calls itself on `xs`. That is the recursive call. Here is how Lean evaluates `sumList [4, 5, 6]`, rewriting step by step:

```figure
{"type":"steps","alt":"The call sum of 4, 5, 6 is rewritten again and again, leaving an addition waiting at each step, until the last list is empty and the additions are done from the inside out, giving 15.","steps":[{"text":"sumList [4, 5, 6]","mark":"sumList [4, 5, 6]","note":"matches `x :: xs` with x = 4"},{"text":"4 + sumList [5, 6]","mark":"sumList [5, 6]","note":"the `4 +` waits"},{"text":"4 + (5 + sumList [6])","mark":"sumList [6]"},{"text":"4 + (5 + (6 + sumList []))","mark":"sumList []","note":"matches the arm `[]`"},{"text":"4 + (5 + (6 + 0))","mark":"6 + 0","note":"now the waiting additions can happen"},{"text":"4 + (5 + 6)","mark":"5 + 6"},{"text":"4 + 11","mark":"4 + 11"},{"text":"15"}]}
```

While the list gets shorter, the additions pile up. Only at the end, when `[]` gives the first real number, can they be done, from the inside out.

## Think like this: the design recipe

You do not have to trace every call to write such a function. Follow four steps. Take the task "count how many numbers in a list are bigger than 10":

1. **Cases from the type.** A list is `[]` or `x :: xs`. Write one arm for each, with the results still empty.
2. **Base case.** What is the answer for `[]`? There is nothing in it, so the count is `0`.
3. **Trust the recursion.** For `x :: xs`, pretend that `countBig xs` already works and gives the right count for the rest. You do not have to understand how. This is the step that feels like cheating at first. It is allowed, because the rest is smaller and the base case makes sure the chain of calls ends.
4. **Combine.** You know `x` and the answer for `xs`. If `x` is bigger than 10 the answer is one more than the answer for `xs`, otherwise it is the same.

```lean
def countBig : List Nat -> Nat
  | [] => 0
  | x :: xs => if x > 10 then 1 + countBig xs else countBig xs

#eval countBig [3, 12, 40, 7]
#eval countBig []
```

Output:

```text
2
0
```

## `match` instead of arms

The same function can also be written with a named parameter and a `match`. Both forms mean the same:

```lean
def countBig (xs : List Nat) : Nat :=
  match xs with
  | [] => 0
  | x :: xs => if x > 10 then 1 + countBig xs else countBig xs

#eval countBig [3, 12, 40, 7]
```

Output:

```text
2
```

Use the form you find easier to read. The `match` form is handy when the function has more parameters and only one of them is taken apart.

## Numbers work the same way

For `Nat`, the shapes are `0` and `n + 1`. The recursive call goes to `n`, the number one smaller:

```lean
def sumTo : Nat -> Nat
  | 0 => 0
  | n + 1 => (n + 1) + sumTo n

#eval sumTo 4
```

Output:

```text
10
```

`sumTo 4` is `4 + 3 + 2 + 1 + 0`. In the second arm `n + 1` is the number you got, so `n` is one less than it.

## Why Lean accepts it

Lean wants to be sure that every function ends. Here it sees that in every recursive call the argument is a *part* of the pattern: `xs` from `x :: xs`, `n` from `n + 1`. A part is always smaller, so after finitely many calls you reach `[]` or `0`. This kind of recursion is called **structural recursion**, and Lean checks it by itself. You never have to prove anything.

If you called `sumList (x :: xs)` instead, with the whole list again, Lean would reject the function: the call is no smaller than the input.

## Trees: two recursive calls

A tree node has two smaller parts, so its arm has two recursive calls, one for each subtree:

```lean
inductive Tree where
  | leaf : Tree
  | node (left : Tree) (value : Nat) (right : Tree) : Tree

def Tree.size : Tree -> Nat
  | .leaf => 0
  | .node l _ r => l.size + 1 + r.size

def Tree.total : Tree -> Nat
  | .leaf => 0
  | .node l v r => l.total + v + r.total

def Tree.depth : Tree -> Nat
  | .leaf => 0
  | .node l _ r => 1 + max l.depth r.depth

def sample : Tree :=
  .node (.node .leaf 1 .leaf) 2 (.node .leaf 3 (.node .leaf 4 .leaf))

#eval sample.size
#eval sample.total
#eval sample.depth
```

Output:

```text
4
10
3
```

A few notes. Writing `.leaf` and `.node` without `Tree.` works when Lean knows from the context that a `Tree` is needed. In `def Tree.size`, the name `Tree.size` lets you write `sample.size`: the value goes before the dot. The `_` stands for a value that the arm does not use. `max a b` is the larger of two numbers: the depth is one more than the deeper of the two subtrees.

For `sample.total`, the calls form a tree that is the same shape as the data. Each node adds the results of its two subtrees:

```figure
{"type":"tree","alt":"The call tree of total on the sample tree: the node 2 gives 10, its left child 1 gives 1, its right child 3 gives 7, and below that the node 4 gives 4.","trees":[{"title":"total, one call per node","root":["total 2 = 10","total 1 = 1",["total 3 = 7",null,"total 4 = 4"]]}],"caption":"The calls for `leaf` are left out, they all give `0`."}
```

## Lists of anything

`sumList` works only on `List Nat`. The list structure does not depend on what is in it, so a function like "length" should work for every element type. Write the element type as a **type parameter**:

```lean
def lengthOf {α : Type} (xs : List α) : Nat :=
  match xs with
  | [] => 0
  | _ :: rest => 1 + lengthOf rest

#eval lengthOf [10, 20, 30]
#eval lengthOf ["a", "b"]
#eval lengthOf ([] : List Nat)
```

Output:

```text
3
2
0
```

`α` (the Greek letter alpha) is only a name for "some type". You could call it `a` or `T`, and you do not have to type the Greek letter. `{α : Type}` says: this function is for any type `α`. The curly braces mean that you do not pass it yourself: Lean works it out from the list you give. `List α` is a list whose items all have type `α`. The pattern `_ :: rest` ignores the first item, because the length does not depend on it.
