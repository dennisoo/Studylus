## A type promises very little

A function keeps a number inside a range. You give it a lowest value `lo`, a highest value `hi` and a number `x`. If `x` is below `lo`, the answer is `lo`. If `x` is above `hi`, the answer is `hi`. Otherwise the answer is `x` itself. This is called **clamping**.

```lean
def clamp (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x > hi then hi else x

#eval clamp 2 8 5
#eval clamp 2 8 0
#eval clamp 2 8 20
```

Output:

```text
5
2
8
```

The type of `clamp` says: three numbers go in, one number comes out. That is all that Lean checks. Here is another function with the same type:

```lean
def clampWrong : Nat -> Nat -> Nat -> Nat :=
  fun _ _ _ => 0

#eval clampWrong 2 8 5
```

Output:

```text
0
```

`fun _ _ _ => 0` is a function that ignores its three arguments (the underscore means "I do not use this one") and always answers `0`. It has the same type as `clamp`, and Lean accepts it. **A type tells what kinds of values go in and out. It does not tell what the function must do.**

What a function must do is called its **specification**: a precise description of the wanted behaviour. In this topic you learn to write a specification so that a computer can check it.

## Examples are a start, not the end

The simplest specification is a list of examples: `clamp 2 8 0` is `2`, `clamp 2 8 5` is `5`, `clamp 2 8 20` is `8`. The picture shows what `clamp 2 8` does with the numbers from 0 to 10.

```figure
{"type":"cells","alt":"A table with the inputs x from 0 to 10 in the top row and the results of clamp 2 8 x below them: 2, 2, 2, 3, 4, 5, 6, 7, 8, 8, 8. The inputs 0 and 1 are below the range and are marked, and so are 9 and 10, which are above it. Their results are changed to 2 and 8.","rows":[{"label":"input `x`","items":[0,1,2,3,4,5,6,7,8,9,10],"above":["below","below","","","","","","","","above","above"]},{"label":"`clamp 2 8 x`","items":[2,2,2,3,4,5,6,7,8,8,8],"on":[0,1,9,10]}],"caption":"Inside the range the number stays. Outside, it moves to the nearest end."}
```

But examples only look at single inputs. This function passes all three examples above and is still wrong:

```lean
def clampCheat (_lo _hi x : Nat) : Nat :=
  if x < 2 then 2 else if x > 8 then 8 else x

#eval clampCheat 2 8 0
#eval clampCheat 2 8 5
#eval clampCheat 2 8 20
#eval clampCheat 5 10 0
```

Output:

```text
2
5
8
2
```

It has the range `2` to `8` built in and ignores `lo` and `hi`. The last line shows it: `clamp 5 10 0` must be `5`. You cannot write down an example for every input, because there are infinitely many. What we want is a statement that is true for **all** inputs.

## A property: a statement for all inputs

A **property** says something that must be true for every input. For `clamp` one property is: *the result is never below `lo` and never above `hi`*. But watch out for the case `lo > hi`. The range from `8` to `2` is empty, and no result can be in it. So the property has two parts:

- A **precondition** says what the caller must make sure of. Here it is `lo <= hi`. If it is not met, the function has no duty.
- A **postcondition** says what the function promises about its result, if the precondition was met. Here it is `lo <= result` and `result <= hi`.

We write a property as a function that gets **one input** and answers `true` or `false`. The function that is tested is a parameter too, so we can try the same property on any version of `clamp`:

```lean
def clamp (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x > hi then hi else x

def clampWrong : Nat -> Nat -> Nat -> Nat :=
  fun _ _ _ => 0

def inRange (f : Nat -> Nat -> Nat -> Nat) (lo hi x : Nat) : Bool :=
  lo > hi || (lo <= f lo hi x && f lo hi x <= hi)

#eval inRange clamp 2 8 5
#eval inRange clampWrong 2 8 5
#eval inRange clampWrong 0 8 5
#eval inRange clampWrong 8 2 5
```

Output:

```text
true
false
true
true
```

How to read `inRange`. The parameter `f` is the function under test. `||` means "or", `&&` means "and". The first part, `lo > hi`, is the **opposite** of the precondition. If it is `true`, the whole answer is `true` and the rest is not looked at: no duty, nothing can be wrong. This is how to write "if A then B" with `Bool`: `!A || B`, or with the opposite of `A` written out, as here. Only when the precondition holds, the postcondition is checked.

Look at what the four lines tell. `clampWrong` fails at `2 8 5`: the answer `0` is below `lo = 2`. So a property can unmask a wrong function. But the third line is `true`, although `clampWrong` is wrong: for `lo = 0` the answer `0` happens to be in the range. And in the last line the range is empty, so nothing is demanded. **`true` for one input does not mean that the function is right. `false` for one input does mean that it is wrong.**

## One property is not enough

A second property: *if `x` is already in the range, the result is `x`*. Again with the precondition `lo <= hi`, and another condition on `x`:

```lean
def keepsInside (f : Nat -> Nat -> Nat -> Nat) (lo hi x : Nat) : Bool :=
  lo > hi || !(lo <= x && x <= hi) || f lo hi x == x
```

The three parts joined by `||` read: "the range is empty" or "x is outside the range" or "the result is `x`". If one of the first two is `true`, nothing is demanded.

Now two wrong functions. `fun lo _ _ => lo` always answers `lo`, so it never leaves the range. `fun _ _ x => x` never changes `x`, so it always keeps a number that is inside:

```lean
def inRange (f : Nat -> Nat -> Nat -> Nat) (lo hi x : Nat) : Bool :=
  lo > hi || (lo <= f lo hi x && f lo hi x <= hi)

def keepsInside (f : Nat -> Nat -> Nat -> Nat) (lo hi x : Nat) : Bool :=
  lo > hi || !(lo <= x && x <= hi) || f lo hi x == x

#eval inRange (fun lo _ _ => lo) 2 8 5
#eval keepsInside (fun lo _ _ => lo) 2 8 5
#eval inRange (fun _ _ x => x) 2 8 20
#eval keepsInside (fun _ _ x => x) 2 8 20
```

Output:

```text
true
false
false
true
```

Each wrong function passes one property and fails the other. A specification is the **set of all properties together**. The real `clamp` satisfies both. They are still not complete: a function that answers `lo` for **every** `x` outside of the range passes too, although `clamp 2 8 20` should be `8`. Lesson 3 comes back to this question.

## Bool for one input, Prop for all inputs

So far a property answers for one input. The statement for **all** inputs is written with `forall` (in Lean's own notation `∀`, "for all"). It looks like this:

```lean
def clamp (lo hi x : Nat) : Nat :=
  if x < lo then lo else if x > hi then hi else x

#check forall lo hi x : Nat, lo <= hi -> lo <= clamp lo hi x /\ clamp lo hi x <= hi
```

Output:

```text
∀ (lo hi x : Nat), lo ≤ hi → lo ≤ clamp lo hi x ∧ clamp lo hi x ≤ hi : Prop
```

`#check` shows the type of an expression. This statement has the type `Prop`, a **proposition**: a claim that is true or false. Lean does not compute it, as there are infinitely many `lo`, `hi` and `x` to try. A `Bool` is a value that a program computes. A `Prop` is a statement. The next lesson tests such statements with random inputs.

You can type the ASCII forms on the left. Lean shows the symbols on the right:

| You type | Lean shows | Means |
|---|---|---|
| `forall x : Nat, ...` | `∀ x : Nat, ...` | for every `x` |
| `A -> B` | `A → B` | if `A` then `B` |
| `A /\ B` | `A ∧ B` | `A` and `B` |
| `A \/ B` | `A ∨ B` | `A` or `B` |
| `a <= b` | `a ≤ b` | less than or equal |

## Common misconceptions

- **"My examples pass, so the function is right."** Examples cover the inputs you thought of. `clampCheat` passes them and is wrong.
- **"A property is the code again."** A property says *what* is true, not *how* to compute it. "The result lies between `lo` and `hi`" does not mention `if`. A property that repeats the code finds only typos.
- **"One property says it all."** `fun lo _ _ => lo` satisfies the first property. Several properties exclude different wrong functions.
- **"The precondition is a detail."** A property that demands too much (here: a result in an empty range) rejects correct functions. Say clearly which inputs the function must handle.

## When to use it

Write the properties **before or while** you write a function, not after. Ask: "What must be true about every answer? Which inputs are allowed?" The answers are your specification. Next you check it by testing.

## What to take away

- A type does not tell what a function must do. A **specification** does.
- A **property** is true for all inputs. As a function with one input it answers `true` or `false`; `false` shows a mistake, `true` proves nothing.
- A property has a **precondition** (what the caller must provide) and a **postcondition** (what the result must satisfy). With `Bool`, "if A then B" is `!A || B`.
- Several properties together make the specification; each one excludes some wrong functions.
- The statement for all inputs is a `Prop`, written with `forall`. Next: test it with random inputs.
