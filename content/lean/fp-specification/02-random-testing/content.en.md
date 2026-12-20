## Let the computer try many inputs

In the last lesson you wrote properties as functions for one input. To trust a property you would have to try it on many inputs. You do not want to type hundreds of them. **Property-based testing** lets the computer do it: you write the property once, and the computer makes up random inputs and checks the property on each of them. If an input breaks the property, the computer shows it. Such an input is a **counterexample**.

Lean has a package for this called **Plausible**. Studylus has it built in. You use it with two lines at the very top of the file:

```text
import Plausible
open Plausible
```

`import Plausible` makes the package available. `open Plausible` lets you write `Testable` instead of `Plausible.Testable`. The first time you run code with `import Plausible`, Studylus prepares the package, which takes about a minute. After that, a check takes a few seconds.

Here is the statement about `clamp` from the last lesson. The function `Testable.check` tests it:

```lean
import Plausible
open Plausible

def clamp (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x > hi then hi else x

#eval Testable.check (forall lo hi x : Nat, lo <= hi -> lo <= clamp lo hi x /\ clamp lo hi x <= hi)
```

Output:

```text
Unable to find a counter-example
```

Read the statement from the left. `forall lo hi x : Nat` means: for all numbers `lo`, `hi` and `x`. Then comes the precondition `lo <= hi` and an arrow `->`. After the arrow comes the postcondition: `lo <= clamp lo hi x /\ clamp lo hi x <= hi`, where `/\` means "and". (In Lean's own notation these are `∀`, `→`, `≤` and `∧`. The ASCII forms are easier to type, and both work.) `Testable.check` makes 100 random inputs by default and checks the statement on each.

The answer is **not** "true". It says: *I tried and found nothing.* That is good news, but it is not a proof. More about this below.

## A counterexample

Now a function with a mistake. Somebody thinks that `hi` is not part of the range, so `x >= hi` is moved to `hi - 1`:

```lean
import Plausible
open Plausible

def clampOff (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x >= hi then hi - 1 else x

#eval Testable.check (forall lo hi x : Nat, lo <= hi -> lo <= clampOff lo hi x /\ clampOff lo hi x <= hi) { randomSeed := some 1 }
```

Output:

```text
===================
Found a counter-example!
lo := 8
hi := 8
x := 11
guard: 8 ≤ 8
issue: 8 ≤ 7 does not hold
(0 shrinks)
-------------------
```

Read the report line by line:

- `lo := 8`, `hi := 8`, `x := 11` are the values for which the statement is false.
- `guard: 8 ≤ 8` is the precondition `lo <= hi`. It was fulfilled for these values, so the postcondition counts.
- `issue: 8 ≤ 7 does not hold` is the part that is false: `lo <= clampOff lo hi x` is `8 <= 7`. Indeed `clampOff 8 8 11` is `7`, but the range `8` to `8` holds only the number `8`.
- `(0 shrinks)` says how often the example was made smaller (see below).

The last part of the line, `{ randomSeed := some 1 }`, is a second argument with **settings**. A computer makes "random" numbers by a fixed recipe that starts from a start number, the **seed**. The same seed gives the same numbers. With the seed `1`, you and this lesson see the same counterexample. Without a seed, every run uses new numbers, and the report differs. That is what you want when you test your own code. In the lessons, every check that is expected to find something has a seed, so the output is always the same.

## Shrinking: a smaller counterexample

A random counterexample can be big and hard to read. So Plausible does not stop at the first one it finds. It tries **smaller** inputs of the same kind. A number becomes half of itself, a quarter, and so on down to `0`. For a list, Plausible tries to delete one value, or to make one value smaller. It takes the first candidate that still breaks the property, and starts again from there. When none of these candidates fails, the search stops. This is called **shrinking**.

Here a property that is false for every list with three or more values:

```lean
import Plausible
open Plausible

#eval Testable.check (forall xs : List Nat, xs.length < 3) { randomSeed := some 1 }
```

Output:

```text
===================
Found a counter-example!
xs := [0, 0, 0]
issue: 3 < 3 does not hold
(4 shrinks)
-------------------
```

Whatever random list was found first, shrinking ends with `[0, 0, 0]` here: three values are needed, and each is as small as possible. Here is a short example of such a path. In every step the first smaller candidate that still fails is taken:

```figure
{"type":"cells","alt":"Five lists, one under the other, show how the list 3, 0, 2, 1 is shrunk for the property that the length is below 3. First the first value is deleted, giving 0, 2, 1. Then the 2 becomes 1, giving 0, 1, 1. Then the second 1 becomes 0, giving 0, 0, 1. Then the last 1 becomes 0, giving 0, 0, 0. This list is the final counterexample.","rows":[{"label":"found","items":[3,0,2,1]},{"label":"step 1","items":[0,2,1],"note":"delete the first value"},{"label":"step 2","items":[0,1,1],"on":[1],"note":"make `2` smaller"},{"label":"step 3","items":[0,0,1],"on":[1],"note":"make `1` smaller"},{"label":"step 4","items":[0,0,0],"on":[2],"note":"make `1` smaller: no smaller list fails"}],"caption":"Four shrinks, as in the output above. The path of your own run depends on the list that was found first."}
```

Shrinking is the reason why counterexamples are readable. But the result is **not always the smallest** counterexample that exists, for two reasons:

- For a number, Plausible tries only the halves. From `8` it tries `4`, `2`, `1` and `0`, but never `7`.
- With several variables, Plausible starts with the first one. For every smaller value of it, the other variables get **new random values**. If none of these tries fails, the search stops, and the other variables are not made smaller at all.

This is what happened in the report about `clampOff` above. It says `(0 shrinks)`, although `lo := 1, hi := 1, x := 1` would break the property too. Plausible tried smaller values for `lo`, but the new random values for `hi` and `x` did not break the property, so it kept the first counterexample.

## A property can also be a Bool function

You can use the `Bool` properties of the last lesson, too. Lean reads a `Bool` where a statement is expected as `... = true`. Writing `= true` yourself makes it visible:

```lean
import Plausible
open Plausible

def clamp (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x > hi then hi else x

def clampOff (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x >= hi then hi - 1 else x

def inRange (f : Nat -> Nat -> Nat -> Nat) (lo hi x : Nat) : Bool :=
  lo > hi || (lo <= f lo hi x && f lo hi x <= hi)

#eval Testable.check (forall lo hi x : Nat, inRange clamp lo hi x = true)
#eval Testable.check (forall lo hi x : Nat, inRange clampOff lo hi x = true) { randomSeed := some 1 }
```

Output:

```text
Unable to find a counter-example
===================
Found a counter-example!
lo := 8
hi := 8
x := 11
issue: false does not hold
(0 shrinks)
-------------------
```

The values are what counts. The line `issue: false does not hold` tells only that the `Bool` was `false`. With a statement written as comparisons, as above, Plausible can print the two sides. Both ways find the same bug. A `Bool` function has the advantage that you can also call it by hand, as in lesson 1, to see why it fails for the counterexample.

## No counterexample is not a proof

Plausible makes **100 tests** by default. The `i`-th test has a **size** that grows from `0` in the first test up to `99` in the last. A `Nat` is a random value from `0` up to the size. A list has at most that many values, and each value is at most the size. Two things follow:

1. The first tests are tiny. The number `0` and the list `[]` are tried at once. Edge cases come first, which is good.
2. With the settings above, **no number bigger than 99 is ever tried.**

Look at this function. It has a mistake for numbers above `200`:

```lean
import Plausible
open Plausible

def clampBig (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x > hi then hi else if x > 200 then 0 else x

#eval Testable.check (forall lo hi x : Nat, lo <= x -> x <= hi -> clampBig lo hi x = x) { randomSeed := some 1 }
#eval Testable.check (forall lo hi x : Nat, lo <= x -> x <= hi -> clampBig lo hi x = x) { randomSeed := some 1, maxSize := 1000 }
```

Output:

```text
Unable to find a counter-example
===================
Found a counter-example!
lo := 18
hi := 275
x := 250
guard: 18 ≤ 250
guard: 250 ≤ 275
issue: 0 = 250 does not hold
(1 shrinks)
-------------------
```

The first check finds nothing, although the function is wrong. All numbers were too small. The second check allows sizes up to `1000`, and the bug appears. The other settings you may need are `numInst`, the number of tests (default `100`), and `randomSeed`.

So "Unable to find a counter-example" means only this: *these 100 random inputs were fine.* A bug that needs a rare input, a big number or a special combination can be missed. Think of random testing as a good way to **find** bugs, not as a way to show that there are none. If you know a dangerous input (a boundary, a big number), you can also test it by hand with an example.

## Common misconceptions

- **"No counterexample means the function is correct."** It means only that 100 tries found nothing. Rare inputs are rarely tried, and numbers above `maxSize` never.
- **"A counterexample always means the function is wrong."** The counterexample is real: Plausible has computed the property for exactly these values and it was false. But the **property** may be wrong, or too strict. Read the report and ask which one is wrong.
- **"The report is different on every run, so something is broken."** Without a seed it is meant to be. The seed is for lessons and for bugs you want to reproduce.
- **"I can test anything."** The statement must be one that Lean can check for given values, such as comparisons and equations of numbers and lists. Plausible also needs a way to make and print values of every type in the `forall`. It has this for numbers, `Bool`, `Char`, `String`, `Option`, pairs and lists. For your own types you have to provide it (lesson 4).

## When to use it

Use Plausible after you have written a property and also when a function is fresh and you do not trust it yet. Let it find the first few bugs cheaply. Then read the counterexample and fix the code, or the property.

## What to take away

- `#eval Testable.check (forall x : T, ...)` tests a statement with 100 random inputs. Put `import Plausible` and `open Plausible` at the top.
- It prints `Unable to find a counter-example`, or a report with the values, the failing part and the number of shrinks.
- **Shrinking** makes the counterexample small: it tries smaller values and keeps the first one that still fails.
- A **seed** (`{ randomSeed := some 1 }`) makes a run repeatable. Without it, every run is new.
- No counterexample is no proof: only 100 mostly small inputs were tried. Settings such as `maxSize` and `numInst` change that.
