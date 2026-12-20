## All the combinations

A drinks stall sells two sizes, `S` and `L`, and two drinks, tea and cola. A customer may take any size with any drink. Which orders are possible? There are four, and a program that lists them has to walk through all choices: for each size, for each drink, one order.

`List.flatMap` applies a function that returns a **list** to every item, and puts the lists one after another.

```lean
def sizes : List String := ["S", "L"]
def drinks : List String := ["tea", "cola"]

def orders : List (String × String) :=
  sizes.flatMap (fun s =>
    drinks.flatMap (fun d =>
      [(s, d)]))

#eval orders
#eval [1, 2].flatMap (fun x => [x, x * 10])
```

Output:

```text
[("S", "tea"), ("S", "cola"), ("L", "tea"), ("L", "cola")]
[1, 10, 2, 20]
```

The inner `flatMap` gives, for one size, a list of orders. The outer one joins these lists, one for each size. The innermost function, `[(s, d)]`, is a list with one order: "one result".

## The shape of bind

Compare the type of `flatMap` with the type of `bind`. The arguments are in a different order, and for a method call `xs.flatMap f` that does not matter:

```text
List.flatMap : (α -> List β) -> List α -> List β
bind         : m α -> (α -> m β) -> m β          with m = List
```

It is the same function, with the list first. And the one-item list `[x]` is what `pure` should be for lists: a list with one result. So `List` has everything a monad has: `pure` and `bind`, and the bookkeeping is "run the rest for **each** value, and join all the results".

Plain Lean does **not** have the instance `Monad List`. You can check:

```text
#synth Monad List

error: failed to synthesize
  Monad List
```

So we declare it. It is two lines:

```lean
instance : Monad List where
  pure x := [x]
  bind xs f := xs.flatMap f

def sizes : List String := ["S", "L"]
def drinks : List String := ["tea", "cola"]

def orders : List (String × String) := do
  let s <- sizes
  let d <- drinks
  return (s, d)

#eval orders
```

Output:

```text
[("S", "tea"), ("S", "cola"), ("L", "tea"), ("L", "cola")]
```

The staircase of `flatMap` is now a list of lines. Read `let s <- sizes` as **"for each `s` in `sizes`"**, and the lines after it as the body of the loop. `return (s, d)` is `pure (s, d)`, a list with one item. Compare with the other monads: for `Option`, `<-` means "if there is a value"; for `Except`, "if it did not fail"; for lists, "for each value".

(Because the instance is declared in this program, it is not there in other programs by itself. In this course we declare it where we need it.)

## Where the results come from

A tree shows the choices. Every `<-` is one level, and every path from the top to a leaf is one result:

```figure
{"type":"tree","alt":"A tree of choices. The root is order. It has two children, the sizes S and L. Each size has two children, the drinks. Below S are the leaves S tea and S cola. Below L are the leaves L tea and L cola. The four leaves, read from left to right, are the four results.","caption":"Four paths from the top to a leaf, four orders. The order of the results is the order of the leaves from left to right.","trees":[{"root":["order",["S","S tea","S cola"],["L","L tea","L cola"]],"on":["S tea","S cola","L tea","L cola"]}]}
```

The tree is not a picture of a run in time. `bind` does not "try" a path and go back. It builds the whole list: for each `s`, the list of results of the rest, and then it joins them. The number of results is the product here, two sizes times two drinks.

## Order of the results

The result list is ordered. The first `<-` is the outer loop, and the last `<-` changes fastest. If you swap the two lines, you get the same orders, but in another order:

```lean
instance : Monad List where
  pure x := [x]
  bind xs f := xs.flatMap f

def bySize : List (Nat × Nat) := do
  let a <- [1, 2, 3]
  let b <- [10, 20]
  return (a, b)

def byOther : List (Nat × Nat) := do
  let b <- [10, 20]
  let a <- [1, 2, 3]
  return (a, b)

#eval bySize
#eval byOther
```

Output:

```text
[(1, 10), (1, 20), (2, 10), (2, 20), (3, 10), (3, 20)]
[(1, 10), (2, 10), (3, 10), (1, 20), (2, 20), (3, 20)]
```

The lists have the same items, in a different order. If a test or a rule says "the first result", the order of the lines decides which one is first. It is not random: the same program always gives the same list.

## An empty list drops a choice

What if a choice is not allowed? Suppose a price is `size price + drink price`, and the customer has a budget. The orders over the budget should be left out. A step can say "this branch gives no result" by returning the **empty list**:

```lean
instance : Monad List where
  pure x := [x]
  bind xs f := xs.flatMap f

def sizes : List (String × Nat) := [("S", 2), ("L", 3)]
def drinks : List (String × Nat) := [("tea", 1), ("cola", 2)]

def affordable (budget : Nat) : List (String × String) := do
  let (s, sp) <- sizes
  let (d, dp) <- drinks
  if sp + dp <= budget then [(s, d)] else []

#eval affordable 4
#eval affordable 5
#eval affordable 2
```

Output:

```text
[("S", "tea"), ("S", "cola"), ("L", "tea")]
[("S", "tea"), ("S", "cola"), ("L", "tea"), ("L", "cola")]
[]
```

`if ok then [x] else []` is a filter: `[x]` keeps this path, and `[]` ends it, because there is nothing to continue with: `[].flatMap f` is `[]` for every `f`, just like `none` stops a chain of `Option` steps. The line `if ...` is the last line, so it is the result of the block for this path. With a budget of 4, one path is cut:

```figure
{"type":"tree","alt":"The same tree of choices, with a budget of 4. The leaf L cola costs 5 and is dimmed: it is cut. The other three leaves are kept.","caption":"With a budget of 4, the path to L cola ends in the empty list.","trees":[{"root":["order",["S","S tea","S cola"],["L","L tea","L cola"]],"on":["S tea","S cola","L tea"],"dim":["L cola"]}]}
```

`List` is therefore a monad in which a step may have **no** result (`[]`), **one** (`[x]`) or **many**. `Option` is the special case with at most one.

## The same text, different bookkeeping

The text of a `do` block does not say which monad it is in. The types decide. Here are two functions with the very same body:

```lean
instance : Monad List where
  pure x := [x]
  bind xs f := xs.flatMap f

def sumOption (xs ys : Option Nat) : Option Nat := do
  let a <- xs
  let b <- ys
  return a + b

def sumList (xs ys : List Nat) : List Nat := do
  let a <- xs
  let b <- ys
  return a + b

#eval sumOption (some 1) (some 10)
#eval sumOption none (some 10)
#eval sumList [1, 2] [10, 20]
#eval sumList [] [10, 20]
```

Output:

```text
some 11
none
[11, 21, 12, 22]
[]
```

For `Option` the block means "if both have a value, add them". For `List` it means "for each pair of values, add them". When you read a `do` block, first read the type of the block, because it says what `<-` means. This is what the idea of a monad buys: one notation, and the type chooses the bookkeeping.

## Misconceptions

- **"A `<-` on a list picks one item."** It does not pick. The rest of the block runs for **every** item, and all results are joined.
- **"The program tries a path and goes back if it fails."** The result is simply built from all paths. Nothing is undone.
- **"`return x` leaves the loop."** It is `pure x`, the list `[x]`. The loop goes on with the next item.
- **"The order of the lines does not matter."** For the **set** of results, often not. For the **order** of the results, it does.
- **"Lean has `Monad List`."** Not in plain Lean. We declare it where we need it.

## What to take away

- `List.flatMap` has the shape of `bind`, and `[x]` is `pure x`. With these two, `List` is a monad, but plain Lean has no instance, so we declare it.
- In a `do` block for lists, `let x <- xs` means "for each `x` in `xs`". The result has one entry for each path through the choices, in the order of the lines.
- An empty list stops one path: `if ok then [x] else []` filters.
- The same `do` text means different things for `Option` (if there is a value) and `List` (for each value). The type decides.
