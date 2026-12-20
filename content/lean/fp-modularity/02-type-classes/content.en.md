## The same job for different types

A help desk handles two kinds of things: system alerts and tickets from people. Both have an **urgency**, and in both cases we want to find the most urgent item of a list. But how urgency is calculated depends on the type. An alert has three levels. A ticket gets more urgent the longer it is open.

```lean
inductive Alert where
  | info
  | warning
  | critical
  deriving Repr

structure Ticket where
  title : String
  daysOpen : Nat
  deriving Repr
```

You already know one way to write the search once: the function takes the ranking as an argument.

```lean
inductive Alert where
  | info
  | warning
  | critical
  deriving Repr

def alertRank : Alert -> Nat
  | .info => 1
  | .warning => 5
  | .critical => 10

def mostUrgentBy {α : Type} (rank : α -> Nat) (xs : List α) : Option α :=
  match xs with
  | [] => none
  | x :: rest =>
    match mostUrgentBy rank rest with
    | none => some x
    | some best => if rank best > rank x then some best else some x

#eval mostUrgentBy alertRank [Alert.info, Alert.critical, Alert.warning]
```

Output:

```text
some (Alert.critical)
```

(The extra brackets in the output are how Lean prints a constructor without arguments inside `some`.) On a tie, the item that stands earlier in the list wins.

This works. But every caller has to remember *which* ranking function belongs to *which* type, and has to write it in every call. If someone passes `ticketRank` for a list of alerts, Lean stops them (the types do not fit). But if there were two sensible rankings for `Nat`, nothing would stop a mix-up. For things where the **type** already says which ranking is meant, we would like Lean to find the function itself.

## A class: functions that belong to a type

That is what a **type class** does. A class says: "for a type `α` to be one of us, it must have these functions".

```lean
class Priority (α : Type) where
  rank : α -> Nat
```

A `class` looks like a `structure`, and in fact it is one: it is a record of functions, here with one field, `rank`. The difference is in how it is used. `Priority` takes a type as a parameter: `Priority Alert` is the record of functions that tells how to rank alerts.

An **instance** is one such record for one type:

```text
instance : Priority Alert where
  rank
    | .info => 1
    | .warning => 5
    | .critical => 10
```

`instance : Priority Alert where` starts a definition of a value of the type `Priority Alert`. Below `where` come the fields. The field `rank` is a function, and we write it with the pattern arms that you know from `match`. A shorter form for a function with a normal argument is `rank t := t.daysOpen + 2`, which we use for tickets:

```text
instance : Priority Ticket where
  rank t := t.daysOpen + 2
```

The function `Priority.rank` now works on every type that has an instance:

```lean
inductive Alert where
  | info
  | warning
  | critical
  deriving Repr

structure Ticket where
  title : String
  daysOpen : Nat
  deriving Repr

class Priority (α : Type) where
  rank : α -> Nat

instance : Priority Alert where
  rank
    | .info => 1
    | .warning => 5
    | .critical => 10

instance : Priority Ticket where
  rank t := t.daysOpen + 2

#eval Priority.rank Alert.warning
#eval Priority.rank (Ticket.mk "printer" 4)
#check @Priority.rank
```

Output:

```text
5
6
@Priority.rank : {α : Type} → [self : Priority α] → α → Nat
```

Read the type of `Priority.rank` from the left. `{α : Type}` is a hidden argument that Lean works out. `[self : Priority α]` is a second hidden argument, written in **square brackets**. Then comes the argument that you give, of type `α`, and the result, a `Nat`. So `Priority.rank x` is a short way to say: take the ranking functions for the type of `x`, and call `rank` from them.

## The constraint `[Priority α]`

Now we can write the search once, without a ranking argument:

```lean
class Priority (α : Type) where
  rank : α -> Nat

def mostUrgent {α : Type} [Priority α] (xs : List α) : Option α :=
  match xs with
  | [] => none
  | x :: rest =>
    match mostUrgent rest with
    | none => some x
    | some best => if Priority.rank best > Priority.rank x then some best else some x

#check @mostUrgent
```

Output:

```text
@mostUrgent : {α : Type} → [Priority α] → List α → Option α
```

The part `[Priority α]` is a **constraint**. Read it as: "this function works for every type `α`, **as long as** it is known how to rank an `α`". It does not have a name here and we do not use it by name; the call `Priority.rank best` finds it.

Compare it to `{α : Type}` in `lengthOf`. There, `α` could be anything, because `lengthOf` never looks at the items. Here the function *does* something with the items, ranking them, so `α` is restricted to the types that can do it.

## How Lean finds the instance

At a call, Lean has to fill in the hidden arguments. For `[Priority α]` it **searches** the instances it knows, for one whose type fits. Here `xs` is a list of alerts:

```figure
{"type": "steps", "alt": "How Lean fills in the hidden arguments of the call mostUrgent xs, where xs is a list of alerts. First the type of xs gives alpha as Alert. Then Lean needs a value of type Priority Alert, and finds the instance instPriorityAlert. The call becomes mostUrgent with that instance as the second argument.", "steps": [{"text": "mostUrgent xs", "mark": "mostUrgent xs", "note": "`xs : List Alert`, so `α` is `Alert`"}, {"text": "@mostUrgent Alert ?inst xs", "mark": "?inst", "note": "needed: a value of type `Priority Alert`"}, {"text": "@mostUrgent Alert instPriorityAlert xs", "note": "found: the instance from above, Lean named it"}]}
```

You can ask Lean the same question with `#synth`:

```lean
inductive Alert where
  | info
  | warning

class Priority (α : Type) where
  rank : α -> Nat

instance : Priority Alert where
  rank
    | .info => 1
    | .warning => 5

instance : Priority Nat where
  rank n := n

#synth Priority Alert
#synth Priority Nat
```

Output:

```text
instPriorityAlert
instPriorityNat
```

Two things follow from the way the search works.

- The search looks at the **type**, not at the value. The decision is made when the code is checked, before anything runs.
- You can write an instance for a type you did not define, like `Nat` above. A class is not part of the type. It is a separate fact: "for this type, here is how".

If there is no instance, Lean says so and the code is not accepted. For `mostUrgent ["x"]`, the list items are `String`, and nobody told Lean how to rank a `String`:

```text
error: failed to synthesize instance of type class
  Priority String
```

The message names exactly the instance that is missing, which is usually what you need to know: write it, or use another type.

## What happens underneath

A class is a structure, an instance is a value of that structure, and a constraint is an extra argument. Nothing else. To see that, write the same thing by hand, with an ordinary structure:

```lean
inductive Alert where
  | info
  | warning
  | critical
  deriving Repr

class Priority (α : Type) where
  rank : α -> Nat

def mostUrgent {α : Type} [Priority α] (xs : List α) : Option α :=
  match xs with
  | [] => none
  | x :: rest =>
    match mostUrgent rest with
    | none => some x
    | some best => if Priority.rank best > Priority.rank x then some best else some x

def alertRank : Alert -> Nat
  | .info => 1
  | .warning => 5
  | .critical => 10

#eval @mostUrgent Alert (Priority.mk alertRank) [Alert.info, Alert.warning]
```

Output:

```text
some (Alert.warning)
```

`@` in front of a function name means: show all hidden arguments, and let me give them myself. Here we pass the type `Alert` and a value made with `Priority.mk`, the constructor of the class-structure. That is exactly the argument that the search finds for you. So the version with `mostUrgentBy` and a ranking argument and the version with a class are the same idea. The class only fills in the argument by looking at the type.

## Misconceptions

- **"A class is like a class in Java or Python."** No. A value does not carry its functions with it. A `Ticket` is just data. The functions for it are found by the **type**, outside of the value.
- **"The instance is chosen when the program runs."** No. It is chosen when Lean checks the code, from the types. A list of `Alert` always uses the `Alert` instance.
- **"The type has to be changed to get an instance."** No. Instances can be declared anywhere, also for types of the library. (Inside one program, one instance per type and class is the good rule; lesson 4 shows what happens with two.)

## When to use a class

Use a class when the **type alone** says what the function should be, and when you want to write generic code once against it, like `mostUrgent`. If different callers need different behaviour for the same type (rank tickets by age here, by title there), pass the function as an argument, as in `mostUrgentBy`.

## What to take away

- A `class` is a structure of functions that is indexed by a type; an `instance` is one value of it for one type.
- `[Priority α]` in a signature is a hidden argument that Lean fills in at every call, by searching the declared instances for the type `α`.
- If there is no instance, Lean reports `failed to synthesize instance of type class` and names it. Write the instance.
- The choice depends on the **type**, and is made before the program runs.
- Underneath, nothing new happens: it is the same as passing a record of functions yourself. `@f` shows that hidden argument.
