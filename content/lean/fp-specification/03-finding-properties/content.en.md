## "I have a function. What do I test?"

Testing with random inputs is easy once you have a property. The hard part is finding one. You cannot say "the result is correct" when you test by random inputs: nobody tells you the correct result for a random input. You have to say something that is true **whatever the input is**. This lesson shows five ways to find such statements, and then asks the most important question: *is my specification complete?*

## 1. Doing it twice

Some functions change a value into a "standard" form. Doing it a second time changes nothing. For `clamp`: a number that was forced into the range is already in the range, so clamping again does nothing. A function with this property is called **idempotent**.

## 2. Two calls: what happens when the input changes?

Compare the results of **two calls** with related inputs. If `x` is not bigger than `y`, then `clamp lo hi x` is not bigger than `clamp lo hi y`: a bigger input never gives a smaller answer. This is called **monotone**.

```lean
import Plausible
open Plausible

def clamp (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x > hi then hi else x

#eval Testable.check (forall lo hi x : Nat, lo <= hi -> clamp lo hi (clamp lo hi x) = clamp lo hi x)
#eval Testable.check (forall lo hi x y : Nat, lo <= hi -> x <= y -> clamp lo hi x <= clamp lo hi y)
```

Output:

```text
Unable to find a counter-example
Unable to find a counter-example
```

Neither property needs the "right" answer. They compare the function with itself. That makes them easy to find for many functions: ask "what happens if I apply it twice?", "what if the input gets bigger?", "what if I put two inputs together?".

## 3. Round trip

Many functions come in pairs: one packs, the other unpacks. Compress and decompress, write and read, `encode` and `decode`. Packing and then unpacking must give the original back. Here is a **run-length encoding**: a list is stored as pairs (value, how often in a row). `[5, 5, 5, 2, 5]` becomes `[(5, 3), (2, 1), (5, 1)]`.

```lean
import Plausible
open Plausible

def encode : List Nat -> List (Prod Nat Nat)
  | [] => []
  | x :: xs =>
    match encode xs with
    | (y, n) :: rest => if x == y then (y, n + 1) :: rest else (x, 1) :: (y, n) :: rest
    | [] => [(x, 1)]

def decode : List (Prod Nat Nat) -> List Nat
  | [] => []
  | (x, n) :: rest => List.replicate n x ++ decode rest

#eval encode [5, 5, 5, 2, 5]
#eval decode [(5, 3), (2, 1), (5, 1)]
#eval Testable.check (forall xs : List Nat, decode (encode xs) = xs)
#eval Testable.check (forall xs : List Nat, (encode xs).all (fun p => p.2 > 0) = true)
```

Output:

```text
[(5, 3), (2, 1), (5, 1)]
[5, 5, 5, 2, 5]
Unable to find a counter-example
Unable to find a counter-example
```

The last property is a fourth kind: the **result always has a certain shape**. Here: no run has length `0`. The function `p.2` is the second part of a pair.

`List.replicate n x` makes a list with `n` copies of `x`. Now a version of `encode` with a mistake, and a property that is wrong:

```lean
import Plausible
open Plausible

def encode : List Nat -> List (Prod Nat Nat)
  | [] => []
  | x :: xs =>
    match encode xs with
    | (y, n) :: rest => if x == y then (y, n) :: rest else (x, 1) :: (y, n) :: rest
    | [] => [(x, 1)]

def encodeGood : List Nat -> List (Prod Nat Nat)
  | [] => []
  | x :: xs =>
    match encodeGood xs with
    | (y, n) :: rest => if x == y then (y, n + 1) :: rest else (x, 1) :: (y, n) :: rest
    | [] => [(x, 1)]

def decode : List (Prod Nat Nat) -> List Nat
  | [] => []
  | (x, n) :: rest => List.replicate n x ++ decode rest

#eval Testable.check (forall xs : List Nat, decode (encode xs) = xs) { randomSeed := some 1 }
#eval Testable.check (forall ys : List (Prod Nat Nat), encodeGood (decode ys) = ys) { randomSeed := some 1 }
```

Output:

```text
===================
Found a counter-example!
xs := [6, 6]
issue: [6] = [6, 6] does not hold
(3 shrinks)
-------------------
===================
Found a counter-example!
ys := [(0, 0)]
issue: [] = [(0, 0)] does not hold
(2 shrinks)
-------------------
```

The first counterexample is a real bug: `encode` forgets to add `1` when two neighbours are equal, so `[6, 6]` comes back as `[6]`. The second one is **not** a bug of `encode`. The property goes the other way round (first `decode`, then `encode`), and that direction is false: `[(0, 0)]` means "zero copies of `0`", which `decode` turns into `[]`, and `encode` makes `[]` of it. No `encode` can give a run of length `0` back. **A counterexample may show that the property is wrong.** The round trip holds only in one direction.

## 5. Compare with a simple version

Sometimes you have a fast or clever function and a slow or simple one that is obviously right. The simple one is a **model**. The property says: both give the same result. For counting the digits of a number, the model uses text: `toString n` is the number written as text, and `.length` counts the characters.

```lean
import Plausible
open Plausible

def numDigits (n : Nat) : Nat :=
  if n < 10 then 1 else 1 + numDigits (n / 10)
termination_by n

def numDigitsOff (n : Nat) : Nat :=
  if n < 9 then 1 else 1 + numDigitsOff (n / 10)
termination_by n

#eval Testable.check (forall n : Nat, numDigits n = (toString n).length)
#eval Testable.check (forall n : Nat, numDigitsOff n = (toString n).length) { randomSeed := some 1 }
```

Output:

```text
Unable to find a counter-example
===================
Found a counter-example!
n := 9
issue: 2 = 1 does not hold
(0 shrinks)
-------------------
```

The second function has a typical boundary mistake, `n < 9` instead of `n < 10`. The model finds it, and the counterexample is exactly the number at the boundary. The model does not have to be fast. It only has to be so simple that you believe it.

## Is the specification complete?

You have collected some properties. Are they **enough**? A specification is **complete** if only the correct functions satisfy it. How do you find out? Try to write a **wrong** function that satisfies all your properties. If you can, a property is missing.

Take a sort function. The first property that comes to mind: *the result is sorted*. A function that always gives the empty list satisfies it. A function that gives as many zeros as it got values satisfies *sorted* and *same length*. Only the property *the result has the same values as the input, each as often* (a **permutation** of the input) excludes both. In code, `ys.isPerm zs` is `true` if `ys` and `zs` have the same values, each as often, in any order.

```figure
{"type":"cells","alt":"A table that shows for four functions which of three properties they satisfy for all inputs. The function that always gives the empty list is sorted but has neither the same length nor the same values. The function that gives zeros is sorted and has the same length but not the same values. The function that returns its input unchanged has the same length and values but is not sorted. The real sort function satisfies all three.","rows":[{"label":"always `[]`","items":["yes","no","no"],"above":["sorted","same length","same values"],"on":[1,2]},{"label":"as many zeros","items":["yes","yes","no"],"on":[2]},{"label":"the input itself","items":["no","yes","yes"],"on":[0]},{"label":"a real sort","items":["yes","yes","yes"]}],"caption":"A marked `no` is the property that catches this wrong function. Without the last column, the function that gives zeros passes."}
```

Now the same as a run. The function `sortIns` is a real sort (insertion sort). `sortedOnly`, `sortedSameLength` and `sortedSameValues` are three versions of the specification, from weak to strong:

```lean
import Plausible
open Plausible

def isSorted : List Nat -> Bool
  | x :: y :: rest => x <= y && isSorted (y :: rest)
  | _ => true

def insertSorted (x : Nat) : List Nat -> List Nat
  | [] => [x]
  | y :: ys => if x <= y then x :: y :: ys else y :: insertSorted x ys

def sortIns : List Nat -> List Nat
  | [] => []
  | x :: xs => insertSorted x (sortIns xs)

def sortEmpty (_ : List Nat) : List Nat := []
def sortZeros (xs : List Nat) : List Nat := List.replicate xs.length 0

def sortedOnly (f : List Nat -> List Nat) (xs : List Nat) : Bool :=
  isSorted (f xs)
def sortedSameLength (f : List Nat -> List Nat) (xs : List Nat) : Bool :=
  isSorted (f xs) && (f xs).length == xs.length
def sortedSameValues (f : List Nat -> List Nat) (xs : List Nat) : Bool :=
  isSorted (f xs) && (f xs).isPerm xs

#eval Testable.check (forall xs : List Nat, sortedOnly sortEmpty xs = true)
#eval Testable.check (forall xs : List Nat, sortedSameLength sortEmpty xs = true) { randomSeed := some 1 }
#eval Testable.check (forall xs : List Nat, sortedSameLength sortZeros xs = true)
#eval Testable.check (forall xs : List Nat, sortedSameValues sortZeros xs = true) { randomSeed := some 1 }
#eval Testable.check (forall xs : List Nat, sortedSameValues sortIns xs = true)
```

Output:

```text
Unable to find a counter-example
===================
Found a counter-example!
xs := [0]
issue: false does not hold
(2 shrinks)
-------------------
Unable to find a counter-example
===================
Found a counter-example!
xs := [1]
issue: false does not hold
(1 shrinks)
-------------------
Unable to find a counter-example
```

Line 1: the weak specification accepts the function that always gives `[]`. Line 2: with the length it is rejected. Line 3: the function that gives zeros passes this specification. Line 4: the third property rejects it (`[1]` should give `[1]`, not `[0]`). Line 5: the real sort passes everything.

For sorting, "sorted" together with "same values" is complete. Only one list is a sorted arrangement of the same values. That is the best case: the specification **determines** the result. For other functions a specification may leave freedom on purpose, as for the function that removes repeated values in the exercises, where it does not matter which of the equal values stays.

## Common misconceptions

- **"All my properties pass, so I am done."** They pass for one particular set of functions, maybe also for a wrong one. Try to break your own specification.
- **"A failing property means a bug in the function."** It can be the property, as with the round trip in the wrong direction.
- **"A property that repeats the function is the best property."** Then it finds only typing mistakes. The model is the exception: it is a different, much simpler way to get the answer.
- **"The round trip says everything."** An `encode` that makes one run of length `1` for every value passes the round trip, although it compresses nothing. Add a property about the shape of the result: no two neighbouring runs have the same value.

## When to use it

Go through the five questions for every function: twice? two related inputs? round trip? shape of the result? a simple model? Then try to build a wrong function that passes all your properties.

## What to take away

- Properties do not need the right answer: compare the function with itself (**twice**, **two calls**), with its partner (**round trip**), with the **shape** it must have, or with a **model**.
- A counterexample can show a bug in the function or a mistake in the property.
- A specification is **complete** when no wrong function satisfies it. Look for a wrong function that passes. If you find one, add the missing property.
- For a sort function: *sorted* and *a permutation of the input*.
