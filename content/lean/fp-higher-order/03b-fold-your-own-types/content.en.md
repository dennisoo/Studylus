## The recipe works for every type

In the last lesson you got the fold of the list and of a binary tree. The way to get there was always the same, and it works for any `inductive` type you define:

1. Write one parameter for each constructor.
2. The parameter is a function. It takes the same fields as the constructor, with one change: every field that has the type itself is replaced by its result, of a new type `β`.
3. A constructor without fields becomes a plain value of type `β`.
4. The fold is a function with one case for each constructor. In each case it folds the recursive fields first and then calls the parameter of that constructor.

The result type `β` is the answer you want to compute. It is up to you. The fold does not know what it computes.

## A type with three constructors

Here is a shopping basket. It is either a single item with a price in cents, two baskets together, or a basket with half price:

```lean
inductive Basket where
  | item (cents : Nat)
  | pair (left right : Basket)
  | half (inner : Basket)
```

Apply the recipe. `item` has a field that is not a `Basket`: it stays a `Nat`, and the constructor becomes a function `Nat -> β`. `pair` has two baskets, so it becomes `β -> β -> β`. `half` has one basket, so it becomes `β -> β`:

| constructor | fields | parameter of the fold |
|---|---|---|
| `item` | `cents : Nat` | `item : Nat -> β` |
| `pair` | `left right : Basket` | `pair : β -> β -> β` |
| `half` | `inner : Basket` | `half : β -> β` |

```lean
inductive Basket where
  | item (cents : Nat)
  | pair (left right : Basket)
  | half (inner : Basket)

def Basket.fold {β : Type} (item : Nat -> β) (pair : β -> β -> β) (half : β -> β) : Basket -> β
  | .item c => item c
  | .pair l r => pair (l.fold item pair half) (r.fold item pair half)
  | .half b => half (b.fold item pair half)
```

Compare it with `Tree.fold` from the last lesson: the shape is the same, only the constructors differ.

## Use it: choose what to compute

Once you have the fold, a function on the type is only a choice of the three replacements. The total price (with whole-number division, so half of an odd number rounds down) and the number of items:

```lean
inductive Basket where
  | item (cents : Nat)
  | pair (left right : Basket)
  | half (inner : Basket)

def Basket.fold {β : Type} (item : Nat -> β) (pair : β -> β -> β) (half : β -> β) : Basket -> β
  | .item c => item c
  | .pair l r => pair (l.fold item pair half) (r.fold item pair half)
  | .half b => half (b.fold item pair half)

def Basket.total (b : Basket) : Nat :=
  b.fold (fun c => c) (fun l r => l + r) (fun t => t / 2)

def Basket.items (b : Basket) : Nat :=
  b.fold (fun _ => 1) (fun l r => l + r) (fun n => n)

def sample : Basket :=
  .pair (.item 400) (.half (.pair (.item 300) (.item 100)))

#eval sample.total
#eval sample.items
```

Output:

```text
600
3
```

`sample` is `400` plus half of `300 + 100`, so `600`. `half` does nothing to the count, so its replacement is `fun n => n`. The type `β` is `Nat` in both functions, but it does not have to be: a fold can also produce a `String`, a `Bool`, or another `Basket`.

## The result can be the type itself

`β` can be any type, also `Basket`. Then the replacements build a new basket. Use the constructors as replacements and you get the same basket back; change one replacement and you change that part:

```lean
inductive Basket where
  | item (cents : Nat)
  | pair (left right : Basket)
  | half (inner : Basket)

def Basket.fold {β : Type} (item : Nat -> β) (pair : β -> β -> β) (half : β -> β) : Basket -> β
  | .item c => item c
  | .pair l r => pair (l.fold item pair half) (r.fold item pair half)
  | .half b => half (b.fold item pair half)

def Basket.cheaper (b : Basket) : Basket :=
  b.fold (fun c => .item (c / 2)) (fun l r => .pair l r) (fun t => .half t)

def Basket.total (b : Basket) : Nat :=
  b.fold (fun c => c) (fun l r => l + r) (fun t => t / 2)

#eval (Basket.cheaper (.pair (.item 400) (.half (.item 100)))).total
```

Output:

```text
225
```

Here `β` is `Basket` itself. `item` rebuilds an item with half the price, `pair` and `half` rebuild themselves. The basket `pair (item 400) (half (item 100))` becomes `pair (item 200) (half (item 50))`, and its total is `200 + 25 = 225`. This is how `map` on a tree or a list is a fold, too: the list version is `xs.foldr (fun x acc => f x :: acc) []`.

## How to think about it

- Do not write a recursive call in the function you pass to the fold. The fold already made the call for every recursive field, and you get the results as arguments.
- Ask for each constructor: if I already know the answer for every part of the same type, how do I get the answer for the whole?
- For a constructor without recursive fields the answer is direct, like `item c`.
- The type of the answer `β` has to be the same in all replacements, because every one of them can be the argument of another one.

## What to take away

- The fold of any `inductive` type has one parameter for each constructor. Fields of the type itself are replaced by the result `β`, other fields stay as they are.
- A function on the type that only needs the results for the parts is a fold with the right replacements. You do not repeat the recursion.
- The answer type `β` can be a number, text, a function or the type itself.
