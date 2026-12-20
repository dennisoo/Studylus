## The property that is almost never tested

Many properties start with "if the input is ...". A function that merges two sorted lists works only for sorted lists. A function that divides needs a divisor that is not zero. This condition on the input is a **precondition** (lesson 1). In a statement it is written with an arrow `->`: `xs.length >= 6 -> isSorted xs = true -> ...` reads "if the list has at least six values and is sorted, then ...".

How does Plausible test such a statement? It makes a random input and looks at the precondition. If the input does not satisfy it, the input is thrown away and a new one is made, up to ten times for one test. Fine for `lo <= hi`: about half of the random pairs satisfy it. But a random list of six or more numbers is almost never sorted:

```lean
import Plausible
open Plausible

def isSorted : List Nat -> Bool
  | x :: y :: rest => x <= y && isSorted (y :: rest)
  | _ => true

#eval Testable.check (forall xs : List Nat, xs.length >= 6 -> isSorted xs = true -> xs.length < 6) { randomSeed := some 1 }
```

Output:

```text
Gave up after failing to generate values that fulfill the preconditions 100 times.
```

The property is **false** (a sorted list with six values is a counterexample), but nothing was found. All 100 tests ran out of tries. This is **not** an error in your code and not a pass: the check did not test anything. The seed `{ randomSeed := some 1 }` is explained in lesson 2: it makes the random numbers, and so the report, the same on every run.

A warning: the message appears only when **all** tests failed to find a valid input. If only a few inputs pass the precondition, the check says `Unable to find a counter-example` and tested only those few. Both a "gave up" and an "unable" after a rare precondition should make you suspicious. The remedy is the same: **build inputs that satisfy the precondition by construction**.

```figure
{"type":"cells","alt":"Two rows of four boxes each. The first row has the random numbers 3, 0, 2, 4, labelled gaps. The second row has the numbers 3, 3, 5, 9, labelled running sums, which are never smaller than the number to their left.","rows":[{"label":"gaps (random)","items":["3","0","2","4"],"above":["1st","2nd","3rd","4th"]},{"label":"running sums","items":["3","3","5","9"]}],"caption":"Make a sorted list by adding up random gaps. Each value is the one before plus a gap, so the list can never go down."}
```

## A generator for sorted lists

The idea in the picture: choose any list of **gaps**, and add them up one after the other. The result is always sorted, whatever the gaps are. The function `runningSums` does this: it keeps the `total` so far and puts `total + gap` into the result.

To tell Plausible about this, you need three things:

1. A new type that means "a sorted list": `structure SortedList where items : List Nat`. A `structure` is a record with named fields; `deriving Repr` lets Lean print it.
2. An **`Arbitrary` instance**, which says how to make a random value of this type.
3. A **`Shrinkable` instance**, which says how to make a value smaller after a failure.

The instances below are a recipe. Lean has a feature called *type classes* that is behind `instance`; a later topic explains how it works. For now, read each line like this:

- `instance : Arbitrary SortedList where` means "here is how to make random sorted lists".
- `arbitrary := do ...` is the generator. `do` starts a short step-by-step block.
- `let gaps <- Gen.listOf (Arbitrary.arbitrary : Gen Nat)` draws a random list of random numbers and calls it `gaps`. The arrow `<-` means "run this generator and give me what it makes".
- `return { items := runningSums 0 gaps }` hands out the result. The last line of the block needs this `return`.
- The shrink function takes the usual shrunk lists of `s.items`, keeps only those that are still sorted (`filter isSorted`), and wraps each one again. This matters: a shrunk value that breaks the precondition would make a misleading counterexample.

In your own generator, the right side decides between `<-` and `:=`:

- The right side is a generator, as in `let k <- between 1 6`: use `<-`. (You will meet the helper `between` below.)
- The right side is a normal value, as in `let next := k + 1`: use `:=`.

If you mix them up, the error message talks about types such as `Gen Nat` or `ULift StdGen`. You do not have to understand it: check the arrows and the `return` first.

```lean
import Plausible
open Plausible

def isSorted : List Nat -> Bool
  | x :: y :: rest => x <= y && isSorted (y :: rest)
  | _ => true

def runningSums : Nat -> List Nat -> List Nat
  | _, [] => []
  | total, gap :: gaps => (total + gap) :: runningSums (total + gap) gaps

structure SortedList where
  items : List Nat
  deriving Repr

instance : Arbitrary SortedList where
  arbitrary := do
    let gaps <- Gen.listOf (Arbitrary.arbitrary : Gen Nat)
    return { items := runningSums 0 gaps }

instance : Shrinkable SortedList where
  shrink s := ((Shrinkable.shrink s.items).filter isSorted).map (fun xs => { items := xs })

#eval Testable.check (forall s : SortedList, isSorted s.items = true)
#eval Testable.check (forall s : SortedList, s.items.length < 5) { randomSeed := some 1 }
```

Output:

```text
Unable to find a counter-example
===================
Found a counter-example!
s := { items := [0, 0, 0, 0, 0] }
issue: 5 < 5 does not hold
(21 shrinks)
-------------------
```

The first check tests the generator itself: every list it makes is sorted. Do this for every generator you write. The second is a deliberately false property, to show that the report works and that shrinking ends at a small value: five zeros is the smallest sorted list that is not shorter than five. Without the filter in the shrink function, a shrunk list could be unsorted, and then it would not be a value your generator can make.

## Two values that belong together

Some types have **an invariant between fields**: a rule that must hold for the whole value. A time window has a start and a stop, and `start <= stop`. If you let Lean derive a generator, it fills each field on its own, and the rule breaks.

```lean
import Plausible
open Plausible

structure Window where
  start : Nat
  stop : Nat
  deriving Repr, Arbitrary

instance : Shrinkable Window := {}

#eval Testable.check (forall w : Window, w.start <= w.stop) { randomSeed := some 1 }
```

Output:

```text
===================
Found a counter-example!
w := { start := 1, stop := 0 }
issue: 1 ≤ 0 does not hold
(0 shrinks)
-------------------
```

(`≤` is the printed form of `<=`. In your own code you write `<=`.) Two things are new. `deriving Arbitrary` asks Lean to build a generator that fills every field independently. `instance : Shrinkable Window := {}` says "do not shrink this type"; the empty braces are a valid instance that offers no smaller values.

To keep the rule, make the second value **depend on** the first: first choose `start`, then choose `stop` from the numbers that are at least `start`. `Gen.choose Nat lo hi proof` picks a number from `lo` to `hi`. The `proof` is a promise that `lo <= hi`; `by omega` proves it, and `omega` is a Lean tool that solves such number facts. Below it has to prove `0 <= hi - lo`, which is true for all natural numbers. With other limits it can fail. So do not call `Gen.choose` in your own generators. Use the helper `between`, which hides it and gives a plain `Nat`:

```lean
import Plausible
open Plausible

def between (lo hi : Nat) : Gen Nat := do
  let k <- Gen.choose Nat 0 (hi - lo) (by omega)
  return lo + k

structure Window where
  start : Nat
  stop : Nat
  deriving Repr

instance : Arbitrary Window where
  arbitrary := do
    let a <- between 0 20
    let b <- between a 20
    return { start := a, stop := b }

instance : Shrinkable Window := {}

#eval Testable.check (forall w : Window, w.start <= w.stop)
```

Output:

```text
Unable to find a counter-example
```

How `between` works: it picks `k` from `0` to `hi - lo` and returns `lo + k`, which lies between `lo` and `hi`. If `lo > hi`, then `hi - lo` is `0` and the result is `lo`, so call it with `lo <= hi`.

To look at what a generator makes, use `#sample`. It prints ten random values, and the values are **different every time**, so no output is checked here:

```lean
import Plausible
open Plausible

def between (lo hi : Nat) : Gen Nat := do
  let k <- Gen.choose Nat 0 (hi - lo) (by omega)
  return lo + k

structure Window where
  start : Nat
  stop : Nat
  deriving Repr

instance : Arbitrary Window where
  arbitrary := do
    let a <- between 0 20
    let b <- between a 20
    return { start := a, stop := b }

#sample (Arbitrary.arbitrary : Gen Window)
```

It may print something like this (your numbers differ):

```text
{ start := 2, stop := 19 }
{ start := 7, stop := 16 }
{ start := 1, stop := 12 }
{ start := 14, stop := 20 }
{ start := 8, stop := 10 }
...
```

## Rules for good generators and shrinkers

- A **generator** returns only valid values. Check it with a property: `forall v : T, valid v`.
- A **shrinker** returns only valid, **smaller** values. If a candidate is not smaller, shrinking can run in a circle, and an invalid one gives a counterexample that does not belong to your problem.
- A generator that makes only small values, or the same few values, tests little. Look at `#sample`.
- Filtering (`xs.length >= 6 -> ...`) is fine when most inputs pass. When few pass, build the valid input.

## Common misconceptions

- **"Gave up means the property is fine."** It means nothing was tested.
- **"Unable to find a counter-example means the precondition was met often."** It only means it was met at least once.
- **"`deriving Arbitrary` is always right."** It fills every field alone. An invariant between fields needs your own generator.
- **"The shrinker may return anything."** It must return smaller values that are still valid.

## When to use it

Use a precondition in the statement when the input is valid most of the time. Write a generator when the valid inputs are rare or have a structure (sorted, balanced, a rule between fields). Test the generator as well.

## What to take away

- A precondition with `->` throws away inputs that do not fit. If almost all are thrown away, the check **gives up** or tests very few cases.
- A generator builds valid inputs by construction: random gaps, then running sums.
- `Arbitrary` and `Shrinkable` instances are a recipe here; the mechanics (type classes, `do`) come in later topics.
- Test the generator, and keep shrinking valid.
