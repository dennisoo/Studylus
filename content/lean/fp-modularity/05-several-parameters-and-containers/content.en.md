## A class about two types

So far, a class had one type in it: `Cost α`, `Priority α`. But some facts are about **two** types. "A temperature in Celsius can be turned into one in Fahrenheit" talks about a pair of types. A class can have several parameters:

```lean
structure Celsius where
  deg : Int
  deriving Repr

structure Fahrenheit where
  deg : Int
  deriving Repr

structure Kelvin where
  deg : Int
  deriving Repr

class Convert (α β : Type) where
  convert : α -> β

instance : Convert Celsius Fahrenheit where
  convert c := Fahrenheit.mk (c.deg * 9 / 5 + 32)

instance : Convert Celsius Kelvin where
  convert c := Kelvin.mk (c.deg + 273)

#eval (Convert.convert (Celsius.mk 100) : Fahrenheit)
#eval (Convert.convert (Celsius.mk 100) : Kelvin)
```

Output:

```text
{ deg := 212 }
{ deg := 373 }
```

`Convert Celsius Fahrenheit` is a different fact from `Convert Celsius Kelvin`. Both instances are about the same source type, so **the target is chosen by the context**. In the two `#eval` lines the annotation `: Fahrenheit` and `: Kelvin` is what tells Lean. (The division gives a whole number, rounded down, so most Fahrenheit values are only approximate. For this lesson that is fine.)

Without the annotation Lean has no information about the second type:

```text
def boiling := Convert.convert (Celsius.mk 100)

error: typeclass instance problem is stuck
  Convert Celsius ?m.5
```

**Stuck** means: Lean waits for the unknown `?m.5` (a hole that is not filled yet) to be known, and it never is. Lean will not guess among several instances. Add a type annotation, or a type on the function that holds the result.

## Output parameters: when one type decides the other

Sometimes the second type is not a free choice. Think of a class for "things that hold elements": a `String` holds `Char`, a `List α` holds `α`, an `Array α` holds `α`. The container decides the element type.

```lean
class Elements (c : Type) (e : outParam Type) where
  toList : c -> List e

instance : Elements String Char where
  toList s := s.toList

instance {α : Type} : Elements (List α) α where
  toList xs := xs

instance {α : Type} : Elements (Array α) α where
  toList xs := xs.toList

def countAll {c e : Type} [Elements c e] (x : c) : Nat :=
  (Elements.toList x).length

def total {c : Type} [Elements c Nat] (x : c) : Nat :=
  (Elements.toList x).foldl (fun a b => a + b) 0

#eval Elements.toList "abc"
#eval countAll [10, 20]
#eval countAll #[true]
#eval total [1, 2, 3]
#eval total #[4, 5]
```

Output:

```text
['a', 'b', 'c']
2
1
6
9
```

`outParam Type` marks `e` as an **output**: Lean does **not** have to know it before it searches. It looks only at `c`, finds the instance, and takes `e` from the instance. That is why `Elements.toList "abc"` works without any annotation, and gives `List Char`.

Without `outParam`, the same call is stuck, just like `Convert` above:

```text
error: typeclass instance problem is stuck
  Elements String ?m.3
```

The rule for choosing: **`outParam` only if each value of the other parameters has exactly one answer.** A `String` has one element type, so `e` is an output. A Celsius value can become Fahrenheit or Kelvin, so `β` of `Convert` is not an output; if you marked it as an output, Lean would take one of the two instances for you and ignore the annotation. Asking for `Kelvin` would then fail with a type mismatch.

Look at the library: the addition `a + b` is `HAdd α β γ`, and there `γ` is an `outParam`: if you know the types of the two arguments, then the result type is determined by the instance. `#check @HAdd.hAdd` shows it: the type contains `{γ : outParam (Type u_3)}`.

## A class for type constructors

Some interfaces are about **containers**, not about the items. A list, an array and a queue all can be empty, take an item, and tell you all items. The container is a type that waits for one more type, the item type. `List` alone, without an argument, is such a thing: a function from types to types. Its type is `Type → Type` (more exactly `Type u → Type u`, but we only use `Type`).

```text
List Nat      : Type          a type of values
List          : Type → Type   a type constructor
```

A class over it has this parameter:

```lean
class Collection (f : Type -> Type) where
  empty {α : Type} : f α
  add {α : Type} : α -> f α -> f α
  toList {α : Type} : f α -> List α

instance : Collection List where
  empty := []
  add x xs := x :: xs
  toList xs := xs

instance : Collection Array where
  empty := #[]
  add x xs := xs.push x
  toList xs := xs.toList

structure Queue (α : Type) where
  front : List α
  back : List α

instance : Collection Queue where
  empty := Queue.mk [] []
  add x q := Queue.mk q.front (x :: q.back)
  toList q := q.front ++ q.back.reverse

def fromList {f : Type -> Type} [Collection f] {α : Type} (xs : List α) : f α :=
  xs.foldl (fun acc x => Collection.add x acc) Collection.empty

#eval Collection.toList (fromList [1, 2, 3] : List Nat)
#eval Collection.toList (fromList [1, 2, 3] : Array Nat)
#eval Collection.toList (fromList [1, 2, 3] : Queue Nat)
```

Output:

```text
[3, 2, 1]
[1, 2, 3]
[1, 2, 3]
```

In the class, `empty {α : Type} : f α` means: an empty `f`, for any item type. The `{α : Type}` stands inside each field, because each function works for every item type. The function `fromList` is written **once**, against the interface, and works for all three. The result type `f α` is a free choice of the caller, so the call needs the annotation `: Array Nat`; without it, Lean cannot know which `f` is wanted and reports "stuck" again.

Look at the three outputs. The code was the same, but the order differs: a list puts new items in **front**, an array and a queue put them at the **back**. That is allowed by the class as written, because it does not say where `add` puts the item. If a function needs more (for example, "the item that was added last comes out first"), the class must say it, and it must be a rule that every instance follows. This is the same point as in lesson 3: the instances have to meet the rules that the generic code relies on.

## Your own interface: a feed of values

Now we make a small interface of our own. A **feed** hands out values one at a time: `next?` gives the next value and the rest of the feed, or `none` if it has ended. The feed has a type `s` and gives values of type `α`, which is decided by `s`.

```lean
class Feed (s : Type) (α : outParam Type) where
  next? : s -> Option (α × s)

instance {α : Type} : Feed (List α) α where
  next?
    | [] => none
    | x :: rest => some (x, rest)

structure Countdown where
  left : Nat

instance : Feed Countdown Nat where
  next? c :=
    match c.left with
    | 0 => none
    | n + 1 => some (n + 1, Countdown.mk n)

def take {s α : Type} [Feed s α] : Nat -> s -> List α
  | 0, _ => []
  | n + 1, src =>
    match Feed.next? src with
    | none => []
    | some (x, rest) => x :: take n rest

#eval take 3 (Countdown.mk 10)
#eval take 5 (Countdown.mk 2)
#eval take 2 ["a", "b", "c"]
```

Output:

```text
[10, 9, 8]
[2, 1]
["a", "b"]
```

`take n src` collects at most `n` values. It knows nothing about lists or countdowns. It only uses `next?`. The `Nat` argument also makes the recursion safe: it gets smaller in every call, so Lean sees that it ends, even for a feed that never ends.

Instances can be built from other feeds, with a constraint as in the last lesson. A feed that applies a function to every value of another feed:

```lean
class Feed (s : Type) (α : outParam Type) where
  next? : s -> Option (α × s)

structure Countdown where
  left : Nat

instance : Feed Countdown Nat where
  next? c :=
    match c.left with
    | 0 => none
    | n + 1 => some (n + 1, Countdown.mk n)

def take {s α : Type} [Feed s α] : Nat -> s -> List α
  | 0, _ => []
  | n + 1, src =>
    match Feed.next? src with
    | none => []
    | some (x, rest) => x :: take n rest

structure Mapped (s : Type) (α β : Type) where
  src : s
  f : α -> β

instance {s α β : Type} [Feed s α] : Feed (Mapped s α β) β where
  next? m :=
    match Feed.next? m.src with
    | none => none
    | some (x, rest) => some (m.f x, { m with src := rest })

def squares : Mapped Countdown Nat Nat :=
  Mapped.mk (Countdown.mk 10) (fun n => n * n)

#eval take 4 squares
#eval take 3 (Mapped.mk squares (fun (n : Nat) => toString n ++ "!"))
```

Output:

```text
[100, 81, 64, 49]
["100!", "81!", "64!"]
```

The second `#eval` stacks a feed on a feed. Each layer has an instance, and the search takes them one by one: `Feed (Mapped (Mapped Countdown Nat Nat) Nat String) String` needs `Feed (Mapped Countdown Nat Nat) Nat`, which needs `Feed Countdown Nat`. The annotation `(n : Nat)` is needed: without it Lean does not know the type of `n` in the function, and a class problem that depends on it is stuck.

Here is the picture of what depends on what:

```figure
{"type": "graph", "alt": "A directed graph. The function take points to the class Feed. The instances for List, Countdown and Mapped each point to Feed, too. No arrow runs between take and the instances.", "graphs": [{"title": "who knows whom", "directed": true, "edges": [["take", "Feed"], ["List", "Feed"], ["Countdown", "Feed"], ["Mapped", "Feed"]], "on": ["Feed"]}], "caption": "`take` uses the interface `Feed`, the three instances implement it. All arrows point to the interface, none from `take` to an instance."}
```

The interface is in the middle. The function `take` can be changed without looking at the feeds, and a new feed can be added without changing `take`. That is the same data abstraction as in lesson 1, now for a whole family of types.

## Misconceptions

- **"If Lean says *stuck*, an instance is missing."** No. *Stuck* means a type is still unknown. A missing instance gives `failed to synthesize`. Fix a stuck problem with an annotation; fix a missing instance by writing it.
- **"An `outParam` is a result that the function computes."** No, it is still a *type*, found by the instance search, before anything runs.
- **"A class over `f : Type → Type` can describe `Nat`."** No. `Nat` is a type, not a type constructor. Lean rejects `Collection Nat`, because it expects `Type → Type` there.

## When to use it

- Several parameters: when a fact is about a relation between types (`Convert`), or when you want generic code over a family (`Feed`).
- `outParam`: when the other parameters decide the output type. It saves annotations.
- Type constructors: when you want one function for many containers. If you only ever use `List`, you do not need it.
- Keep the class small, and write what its functions promise. The generic code can rely on nothing else.

## What to take away

- A class can have several parameters: `class Convert (α β : Type)`.
- Lean will not search while a parameter is still unknown; it reports *stuck*. Add an annotation.
- `outParam` marks a parameter that is decided by the other ones. Use it only when that is true.
- `class C (f : Type → Type)` is about type constructors such as `List` or `Array`, and lets you write one function for all of them.
- Generic functions that only use the interface cannot depend on how an instance stores things. What they rely on must be written in the class, and every instance must follow it.
