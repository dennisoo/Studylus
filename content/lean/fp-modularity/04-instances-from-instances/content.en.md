## One instance for a whole family of types

A web shop knows how much an item costs. It also wants to know how much a **list** of items costs, a basket that may be empty, a pair of a gift and its box, and a shelf of items stored in a tree. Writing a `Cost` instance by hand for every one of these shapes would never end: `List Item`, `List (List Item)`, `Option Item`, `Option (List Item)`, and so on.

The answer is an instance that **needs other instances**. It says: "if you know how to cost an `α`, then I know how to cost a `List α`."

```lean
structure Item where
  name : String
  price : Nat
  grams : Nat
  deriving Repr

class Cost (α : Type) where
  cost : α -> Nat

instance : Cost Item where
  cost i := i.price

def sumList {α : Type} [Cost α] : List α -> Nat
  | [] => 0
  | x :: xs => Cost.cost x + sumList xs

instance {α : Type} [Cost α] : Cost (List α) where
  cost xs := sumList xs

def tea : Item := Item.mk "tea" 350 100
def mug : Item := Item.mk "mug" 800 300

#eval Cost.cost [tea, mug]
#eval Cost.cost [[tea, mug], [], [tea]]
```

Output:

```text
1150
1500
```

Read the instance line: `instance {α : Type} [Cost α] : Cost (List α)`. In front of the colon, it has the same two kinds of arguments as a function: the hidden type `α`, and the constraint `[Cost α]`. After the colon stands what the instance gives: `Cost (List α)`. Inside, `sumList` uses `Cost.cost x` for the items, and Lean finds that from the constraint.

The second `#eval` shows the point. A list of lists was never mentioned, and still it works. Lean finds the instance for `List (List Item)` by using the instance for `List α` **twice** and the instance for `Item` once. The search follows the types downwards:

```figure
{"type": "cells", "alt": "The search for an instance of Cost for a list of options of items, in three rows. Cost for List of Option of Item needs Cost for Option of Item. That needs Cost for Item, which is an instance that is written directly.", "rows": [{"label": "wanted", "items": ["Cost (List (Option Item))"], "note": "the `List` instance needs the next row"}, {"label": "then", "items": ["Cost (Option Item)"], "note": "the `Option` instance needs the next row"}, {"label": "then", "items": ["Cost Item"], "on": [0], "note": "written directly, the search ends"}], "caption": "Each instance with a constraint turns one problem into a smaller one. The search ends at an instance without constraints."}
```

You can ask Lean to show the whole chain with `pp.explicit`, which makes it print the hidden arguments:

```lean
structure Item where
  name : String
  price : Nat

class Cost (α : Type) where
  cost : α -> Nat

instance : Cost Item where
  cost i := i.price

instance {α : Type} [Cost α] : Cost (List α) where
  cost xs := (xs.map Cost.cost).foldl (fun a b => a + b) 0

instance {α : Type} [Cost α] : Cost (Option α) where
  cost
    | none => 0
    | some x => Cost.cost x

set_option pp.explicit true in
#synth Cost (List (Option Item))
```

Output:

```text
@instCostList (Option Item) (@instCostOption Item instCostItem)
```

The instance for `List` got the instance for `Option` as its argument, and that one got the instance for `Item`. The instances are values, and they are built from each other like function calls. (Lean gave the names `instCostList` and so on itself.)

## Pairs, options and your own trees

The same pattern works for a pair: both parts need a `Cost`.

```text
instance {α β : Type} [Cost α] [Cost β] : Cost (α × β) where
  cost p := Cost.cost p.1 + Cost.cost p.2
```

And for your own types, such as a tree. Write the helper by structural recursion first, then the instance that calls it. Here is the whole file:

```lean
structure Item where
  name : String
  price : Nat
  grams : Nat
  deriving Repr

class Cost (α : Type) where
  cost : α -> Nat

instance : Cost Item where
  cost i := i.price

instance {α : Type} [Cost α] : Cost (Option α) where
  cost
    | none => 0
    | some x => Cost.cost x

instance {α β : Type} [Cost α] [Cost β] : Cost (α × β) where
  cost p := Cost.cost p.1 + Cost.cost p.2

inductive Tree (α : Type) where
  | leaf
  | node (l : Tree α) (v : α) (r : Tree α)

def Tree.sum {α : Type} [Cost α] : Tree α -> Nat
  | .leaf => 0
  | .node l v r => l.sum + Cost.cost v + r.sum

instance {α : Type} [Cost α] : Cost (Tree α) where
  cost t := t.sum

def tea : Item := Item.mk "tea" 350 100
def mug : Item := Item.mk "mug" 800 300

#eval Cost.cost (some tea)
#eval Cost.cost (tea, some mug)
#eval Cost.cost (Tree.node (.node .leaf tea .leaf) mug .leaf)
```

Output:

```text
350
1150
1150
```

The three lines cost an option, a pair (`350 + 800`) and a tree with two items (`350 + 800`).

## A method with a default

Sometimes a class has a function that can be written with the others. Then the class can give it a **default**. An instance may leave it out, or replace it.

```lean
structure Item where
  name : String
  price : Nat

class Cost (α : Type) where
  cost : α -> Nat
  isFree : α -> Bool := fun x => cost x == 0

instance : Cost Item where
  cost i := i.price

#eval Cost.isFree (Item.mk "gift" 0)
#eval Cost.isFree (Item.mk "tea" 350)
```

Output:

```text
true
false
```

The field `isFree` has `:= fun x => cost x == 0` after its type. That is its default. The instance for `Item` only wrote `cost`, and `isFree` was filled in with the default. Use a default when one choice is right almost always, and say in the class what it is.

## A class that builds on another class

A class can **extend** another one. Then every instance has to give the functions of both (if an instance of the smaller class already exists for the type, Lean uses it, and the new instance may leave that function out), and a function that needs the bigger class can also use the smaller one.

```lean
structure Item where
  name : String
  price : Nat
  grams : Nat

class Cost (α : Type) where
  cost : α -> Nat

class Shippable (α : Type) extends Cost α where
  grams : α -> Nat

instance : Shippable Item where
  cost i := i.price
  grams i := i.grams

def fee {α : Type} [Shippable α] (x : α) : Nat :=
  Cost.cost x + Shippable.grams x / 100

#eval fee (Item.mk "mug" 800 300)
#check @Shippable.toCost
```

Output:

```text
803
@Shippable.toCost : {α : Type} → [self : Shippable α] → Cost α
```

`fee` only asks for `[Shippable α]`, and still calls `Cost.cost`. This works because `Shippable.toCost` is itself an instance: from a `Shippable α` Lean can get the `Cost α` inside it, as you see in the type. Use `extends` for a promise like "everything that is `Shippable` can also be costed". Use it when the smaller class is always needed with the bigger one. If not, keep the two classes apart and ask for both: `[Cost α] [Shippable α]`.

## A wrapper type for a second instance

A type can have only one good instance of a class. What if the shop also wants the cost **with tax**? A good solution: a new type that wraps the old one, and an instance for the wrapper.

```lean
structure Item where
  name : String
  price : Nat

class Cost (α : Type) where
  cost : α -> Nat

instance : Cost Item where
  cost i := i.price

structure WithTax (α : Type) where
  item : α

instance {α : Type} [Cost α] : Cost (WithTax α) where
  cost x := Cost.cost x.item * 120 / 100

def mug : Item := Item.mk "mug" 800

#eval Cost.cost mug
#eval Cost.cost (WithTax.mk mug)
```

Output:

```text
800
960
```

The types `Item` and `WithTax Item` are different, so each has its own instance, and the type says which is meant. The wrapper is small: it has one field, and you wrap and unwrap at the border. The same trick works for ordering: to sort in the opposite order, wrap the values in a type whose `compare` swaps the two arguments.

## Two instances for the same type

What if you write two instances of one class for the same type? Lean accepts it. When it searches, it tries the instances in this order: the one with the highest **priority** first, and among equals, the one that was declared **last**.

```lean
structure Item where
  name : String
  price : Nat

class Cost (α : Type) where
  cost : α -> Nat

instance : Cost Item where
  cost i := i.price

instance : Cost Item where
  cost i := i.price + 1

instance (priority := low) : Cost Item where
  cost i := i.price + 100

#eval Cost.cost (Item.mk "tea" 350)
```

Output:

```text
351
```

The last instance of the normal priority wins (`+ 1`). The one with `(priority := low)` is tried only if all others fail. This is hard to see when reading code: which instance is used depends on which declarations are visible and in what order. So the rule for your own code is: **one instance per type and class**, and a wrapper type if you need another.

## Misconceptions

- **"The instance for `List α` works for one kind of list only."** No. It is a rule for every `α` that has a `Cost`, and Lean uses it for every list type that fits.
- **"A constraint in an instance is checked when the program runs."** No. It is part of the search, and the search happens when Lean checks the code. If there is no `Cost` for the item type, you get the error already.
- **"I can put a different instance for `Item` in the middle of a program."** You can declare it, but then everything declared after it uses the new one. That is the reason for the rule above.

## When to use it

- An instance with constraints is the way to support the **type constructors** of a library (`List`, `Option`, pairs) and your own containers with one class.
- A **default** helps when one definition is right for almost every instance.
- `extends` helps when the bigger class is only ever used with the smaller one.
- A **wrapper type** is the answer when one type needs a second behaviour.

## What to take away

- An instance can have constraints: `instance [Cost α] : Cost (List α)` means "if `α` has an instance, so does `List α`". Lean builds the instance for a type like `List (Option Item)` by following the type from the outside to the inside.
- Write such an instance for each type constructor that you want to support: `List`, `Option`, pairs, and your own containers.
- A class field can have a **default** that uses the other fields. An instance may leave the field out.
- `extends` makes a class that includes another one. A function that asks for the big class can use the small one.
- If you need a second instance for a type, use a **wrapper type**. Do not declare two instances for one type.
