## Operators are class functions

You have used `==`, `+`, `<`, `++` and `toString` many times. Why does `a == b` give an error for a new structure until you write `deriving BEq`? Because `==` is not built into the language for every type. It is the name of a function in a **class**, and a type has to have an instance first.

```figure
{"type":"cells","alt":"Five rows. Each row names a class of the library and the notation or function that it provides: BEq gives a == b, Ord gives compare a b, Add gives a + b, Append gives a ++ b, ToString gives toString a.","rows":[{"label":"BEq","items":["a == b"],"note":"equal?, gives Bool"},{"label":"Ord","items":["compare a b"],"note":"gives Ordering: lt, eq or gt"},{"label":"Add","items":["a + b"],"note":"two values of one type"},{"label":"Append","items":["a ++ b"],"note":"two values of one type"},{"label":"ToString","items":["toString a"],"note":"text for people"}],"caption":"Some classes of the library. There are more, for example Mul, Sub, Inhabited and Repr."}
```

So to make `+` work for your own type, you write an instance of `Add`. This lesson goes through the classes that you need most, and says which rules their instances should follow.

## Showing values: `Repr` and `ToString`

Lean has two classes for turning a value into text, with different readers.

- `Repr` is for **programmers**. It is what `#eval` shows. It looks like Lean code: `{ amount := 1205 }`. `deriving Repr` writes it for you.
- `ToString` is for **people**. It is used by `toString x` and in `s!"...{x}..."`. You write it yourself, because only you know how a price should look.

We store money as whole cents. The text shows euros and cents:

```lean
structure Cents where
  amount : Nat
  deriving Repr

def twoDigits (n : Nat) : String :=
  if n < 10 then "0" ++ toString n else toString n

instance : ToString Cents where
  toString c := s!"{c.amount / 100}.{twoDigits (c.amount % 100)}"

#eval Cents.mk 1205
#eval toString (Cents.mk 1205)
#eval s!"price: {Cents.mk 705}"
```

Output:

```text
{ amount := 1205 }
"12.05"
"price: 7.05"
```

`#eval` shows a `String` with quotes. The quotes are not part of the text. Note that `#eval (Cents.mk 1205)` uses `Repr`, not `ToString`, so it shows the structure.

## Numbers for your own type

The operator `+` is notation for a function named `HAdd.hAdd`, the class of "heterogeneous" addition. In it, the two arguments and the result may have three different types. For the usual case, where all three are the same, Lean has a ready instance: if there is an `Add α`, then the `+` of that type works. So you only write `Add`:

```lean
structure Cents where
  amount : Nat
  deriving Repr

instance : Add Cents where
  add a b := Cents.mk (a.amount + b.amount)

instance : OfNat Cents n where
  ofNat := Cents.mk n

#eval (Cents.mk 250) + (Cents.mk 75)
#eval (40 : Cents) + 2
#synth HAdd Cents Cents Cents
```

Output:

```text
{ amount := 325 }
{ amount := 42 }
instHAdd
```

`OfNat` lets you write a number like `40` for your own type. The `n` is the number in the text. `(40 : Cents)` asks for a `Cents`, and Lean uses this instance with `n = 40`. In `(40 : Cents) + 2` the `2` is read as a `Cents` too.

The three types of `HAdd` can really differ. Multiplying a price by a count is a good example: `Cents * Nat` gives `Cents`.

```lean
structure Cents where
  amount : Nat
  deriving Repr

instance : HMul Cents Nat Cents where
  hMul c k := Cents.mk (c.amount * k)

#eval (Cents.mk 250) * 3
```

Output:

```text
{ amount := 750 }
```

Which of these operators you give to a type is a design decision. Adding two prices is meaningful. Adding two dates is not. Do not define an operator just because you can.

## Equal and ordered

`BEq` gives `==`. `Ord` gives `compare a b`, which returns an `Ordering`: `Ordering.lt`, `Ordering.eq` or `Ordering.gt`. With that one function, Lean can build the rest:

- `ltOfOrd` makes the instance of `LT` that gives `a < b`. `leOfOrd` does the same for `<=`.
- `maxOfLe` makes `Max`, which gives `max a b`.

```lean
structure Cents where
  amount : Nat
  deriving Repr, BEq, Ord

instance : LT Cents := ltOfOrd
instance : LE Cents := leOfOrd
instance : Max Cents := maxOfLe

#eval compare (Cents.mk 3) (Cents.mk 5)
#eval (Cents.mk 3) < (Cents.mk 5)
#eval max (Cents.mk 3) (Cents.mk 5)
#eval (Cents.mk 3) == (Cents.mk 3)
#eval [Cents.mk 5, Cents.mk 3, Cents.mk 9].mergeSort
```

Output:

```text
Ordering.lt
true
{ amount := 5 }
true
[{ amount := 3 }, { amount := 5 }, { amount := 9 }]
```

`mergeSort` sorts a list; its default way to compare two items is `<=`, which is why we gave `Cents` an `LE`.

## What `deriving` does

`deriving Repr, BEq, Ord` asks Lean to **write the instances for you**, by looking at the definition of the type:

- `BEq`: two values are equal if they have the same constructor and all fields are equal.
- `Ord`: compare the **constructors** first, in the order in which they are written in the `inductive`; if they are the same, compare the fields from the first to the last, and the first difference decides.
- `Repr`: print the constructor and its fields as Lean code.
- `Inhabited`: use some value that exists, the first one that Lean can build. For a structure, a value whose fields are all `default`.

```lean
inductive Level where
  | low
  | mid
  | high
  deriving Repr, BEq, Ord

structure Slot where
  day : Nat
  hour : Nat
  deriving Repr, BEq, Ord, Inhabited

#eval compare Level.low Level.high
#eval compare (Slot.mk 1 20) (Slot.mk 2 8)
#eval compare (Slot.mk 2 9) (Slot.mk 2 8)
#eval (default : Slot)
```

Output:

```text
Ordering.lt
Ordering.lt
Ordering.gt
{ day := 0, hour := 0 }
```

`Slot` is ordered first by `day`, and by `hour` only if the days are the same. That is the order of the fields, and that is a good reason to write fields in the order of importance. If you want another order, write the instance yourself.

`Inhabited` says: this type has at least one value, and `default` is one of them. Some library functions need it, for example `xs.head!`, which has to return something even when the list is empty.

## The rules behind the names

The classes `BEq`, `Ord`, `Add` and the others contain **only the functions**. Lean does not check any rule about them. This is a valid instance for `Ord`:

```lean
structure Slot where
  day : Nat
  hour : Nat
  deriving Repr

def Slot.cmp (a b : Slot) : Ordering :=
  if a.day < b.day then .lt
  else if a.day == b.day && a.hour < b.hour then .lt
  else .gt

instance : Ord Slot := ⟨Slot.cmp⟩

#eval compare (Slot.mk 1 9) (Slot.mk 1 9)
#eval compare (Slot.mk 1 9) (Slot.mk 1 10)
#eval compare (Slot.mk 1 10) (Slot.mk 1 9)
```

Output:

```text
Ordering.gt
Ordering.lt
Ordering.gt
```

The first line is wrong: a slot is not greater than itself. The function forgot the case `eq`. Lean accepted it, and `sort`, `max` and all the other functions that rely on `compare` will now give odd answers. The rules that an instance of `Ord` should follow are:

- `compare a a` is `eq` (it is **reflexive**).
- `compare a b` is the opposite of `compare b a`: swap `lt` and `gt`, keep `eq`.
- If `a` is below `b` and `b` is below `c`, then `a` is below `c` (it is **transitive**).
- It agrees with `==` if you have both: `compare a b = .eq` exactly when `a == b`.

For `BEq` it is the same kind of rule: `a == a`, and `a == b` gives the same as `b == a`. For `Add` on numbers or prices people expect `a + b = b + a` and `(a + b) + c = a + (b + c)`, and a zero that changes nothing. If you break such a rule, the code that uses your instance can fail in ways that are hard to find.

You already know how to guard such rules: write them as **properties** and test them, as in the previous topic. The simplest way is a function that answers `Bool` and is run on a few values:

```lean
structure Slot where
  day : Nat
  hour : Nat
  deriving Repr

def Slot.cmp (a b : Slot) : Ordering :=
  if a.day < b.day then .lt
  else if a.day == b.day && a.hour < b.hour then .lt
  else .gt

instance : Ord Slot := ⟨Slot.cmp⟩

def reflexive {α : Type} [Ord α] (xs : List α) : Bool :=
  xs.all fun x => compare x x == .eq

def flips {α : Type} [Ord α] (xs : List α) : Bool :=
  xs.all fun a => xs.all fun b => compare a b == (compare b a).swap

def slots : List Slot := [Slot.mk 1 9, Slot.mk 1 10, Slot.mk 2 8]

#eval reflexive slots
#eval flips slots
#eval reflexive [3, 1, 2]
#eval flips [3, 1, 2]
```

Output:

```text
false
false
true
true
```

`xs.all f` is `true` when `f` is true for every item. The check function `flips` tries all pairs of the list. The slots fail both checks, and the numbers pass. A test on a few values cannot prove the rule, but it finds a broken instance quickly.

(Lean also has classes that *state* such a rule, for example `LawfulBEq`, which says that `a == b` is `true` exactly when `a = b`. A deriving handler can make it for you. We do not use these classes here, because using them needs proofs.)

## Common misconceptions

- **"If the instance compiles, it is correct."** No. Lean checks the types of the functions, not the rules. The `Ord` instance above compiles.
- **"`deriving Ord` orders by what I find important."** It orders by the **order of the fields** in the definition (and the constructors in an `inductive`). If you want another order, write the instance.
- **"`Repr` and `ToString` are the same."** No. `#eval` uses `Repr`, and `s!"{x}"` uses `ToString`. A type can have both, and they may show different text.

## When to use it

Use `deriving` for plain data when the shape of the type already says what equal, ordered or printed means. Write the instance yourself when the meaning is different (a price with a decimal point, a custom order). Define an operator such as `+` only when its meaning is clear to every reader.

## What to take away

- `==`, `+`, `<`, `++`, `toString` and `#eval` printing are functions of classes: `BEq`, `Add`, `LT`, `Append`, `ToString`, `Repr`. Your type gets them by an instance.
- `Repr` is for programmers and `#eval`, `ToString` for people and `s!`. `OfNat` makes number literals for your type.
- `Ord` has `compare`; `ltOfOrd`, `leOfOrd` and `maxOfLe` build `<`, `<=` and `max` from it.
- `deriving` writes an instance from the shape of the type. For `Ord`: constructors in order, then fields from first to last.
- An instance has to follow the rules that people expect from the name (for example reflexive and consistent for `compare`). Lean does not check them. Write them as properties, and test them.
- Only define an operator when its meaning is clear.
