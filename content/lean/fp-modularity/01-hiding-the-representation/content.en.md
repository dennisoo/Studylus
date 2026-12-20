## A promise that anyone can break

A speaker has a volume. The volume is a number from `0` to `100`. That is a rule about the data: **every volume has a level of at most 100**. A rule that holds for every value of a type is called an **invariant**.

With a plain `structure`, nothing protects the rule. Anyone can write any level:

```lean
structure Volume where
  level : Nat
  deriving Repr

def Volume.louder (v : Volume) (step : Nat) : Volume :=
  { level := min 100 (v.level + step) }

def broken : Volume := { level := 4000 }

#eval (Volume.louder { level := 60 } 10).level
#eval (Volume.louder broken 10).level
```

Output:

```text
70
100
```

The function `louder` was written by someone who trusted the rule: "the level is at most 100, so I only have to make sure that the result stays there". For the value `broken` the rule is false, and `louder` makes the speaker *quieter*, from `4000` to `100`:

```figure
{"type":"steps","alt":"The evaluation of louder on a volume with level 4000 and step 10. The sum 4000 plus 10 is 4010, the minimum of 100 and 4010 is 100. So louder made the level smaller.","steps":[{"text":"min 100 (4000 + 10)","mark":"4000 + 10","note":"the old level is far above 100"},{"text":"min 100 4010","mark":"min 100 4010"},{"text":"100","note":"louder lowered the level from 4000 to 100"}]}
```

Nothing is wrong inside `louder`. The mistake is the value `broken`, which should never have existed. The more places can create a `Volume`, the more places can break the rule. So the goal is: **few places create values, and each of them keeps the rule.**

## Interface and representation

Two words help here.

- The **representation** is how a value is stored: here, one `Nat` called `level`.
- The **interface** is what other code is allowed to do with the value: make one, ask for its level, make it louder or quieter.

If the outside code uses only the interface, then only the code behind the interface has to keep the invariant. This idea is called **data abstraction**. The outside code cannot know how the value is stored, so it also cannot break it.

## Functions that make values

Functions that build a value from other data are called **constructors** in this lesson (not only the one that `structure` makes). A constructor that checks the rule is a **smart constructor**. There are two common designs:

- `ofNat?` says no: it returns `none` if the number is too big. The caller must handle the `none`.
- `clamp` repairs: it moves a too big number to `100`. The caller always gets a volume.

Which one is right depends on the job. A number that comes from a user may deserve an error message; a number that comes from a calculation may only need to be cut to size.

## Hiding the real constructor

A smart constructor only helps if the plain constructor is not available. A `structure` has a constructor function; its name is `mk` unless you choose another. You can give it a name and a modifier before the fields, written with `::`:

```text
structure Volume where
  private mk ::
  private level : Nat
```

`private mk ::` names the constructor `mk` and marks it `private`. The line `private level : Nat` marks the field `private` as well, so nobody can read it directly. A `private` name can be used in the file where it is declared, but not in other files that import this file.

We also use `namespace Volume` ... `end Volume`. Every name defined between them gets the prefix `Volume.`, so `def clamp` inside it is `Volume.clamp`. That is why `(Volume.clamp 40).louder 70` works: `louder` is found as `Volume.louder` because the value has the type `Volume`.

```lean
structure Volume where
  private mk ::
  private level : Nat
  deriving Repr

namespace Volume

def clamp (n : Nat) : Volume := Volume.mk (min n 100)

def ofNat? (n : Nat) : Option Volume :=
  if n <= 100 then some (Volume.mk n) else none

def toNat (v : Volume) : Nat := v.level

def louder (v : Volume) (step : Nat) : Volume :=
  Volume.mk (min 100 (v.level + step))

def quieter (v : Volume) (step : Nat) : Volume :=
  Volume.mk (v.level - step)

end Volume

#eval (Volume.clamp 4000).toNat
#eval (Volume.ofNat? 4000).map Volume.toNat
#eval (Volume.ofNat? 70).map Volume.toNat
#eval ((Volume.clamp 40).louder 70).toNat
#eval ((Volume.clamp 40).quieter 15).toNat
```

Output:

```text
100
none
some 70
100
25
```

Check the invariant for every function that makes a `Volume`. That is a short list, and you can do it by reading:

- `clamp`: `min n 100` is at most `100`.
- `ofNat?`: the `if` lets only `n <= 100` through.
- `louder`: `min 100 ...` is at most `100`.
- `quieter`: `v.level - step` is at most `v.level` (subtraction on `Nat` stops at `0`), so it is at most `100` too.

Four functions, four short checks. That is all there is to check, and it does not grow when other people write more code.

## What `private` does not do

`private` is about **names**, and the border is the **file**. In the same file as the structure, everything is still reachable. This code compiles and prints:

```lean
structure Volume where
  private mk ::
  private level : Nat

#eval (Volume.mk 4000).level
```

Output:

```text
4000
```

So in a single file `private` does not protect anything; the lesson at the end of this topic returns to this. In two files it does. Here is a file `Volume.lean` with the code above (without the `#eval` lines), and a second file that imports it:

```text
-- Speaker.lean
import Volume

#eval (Volume.clamp 4000).toNat
#eval (Volume.mk 4000).toNat
def loud : Volume := { level := 4000 }
#eval (Volume.clamp 30).level
```

Lean checks `Speaker.lean` and reports:

```text
100
Speaker.lean:5:7: error: Unknown constant `Volume.mk`
Speaker.lean:6:21: error: invalid {...} notation, constructor for `Volume` is marked as private
Speaker.lean:7:6: error: Field `level` from structure `Volume` is private
```

The first line is fine, because it uses the interface. The other three try to go around it, and each fails. (The exact wording of such messages can change between Lean versions.)

Three more remarks:

- `private` does not hide values from printing. Because of `deriving Repr`, `#eval Volume.clamp 30` shows `{ level := 30 }`. That is useful for testing, but outside code should not depend on that text, because it shows the representation.
- `private def` works the same way for helper functions: they can be used inside the file, but no other file can use them by name.
- `private` hides **names**, it is not a secret. In another file, `#print Volume.clamp` still shows the code of the function. What matters for the interface is that other code cannot build a `Volume` by hand or use the field by its name.

## Changing the representation

The test of a good interface: you can change the representation, and the code that uses the interface does not change. Here is the same module, but now the value stores the **room** that is left up to `100`. A level of `70` is stored as `30`.

```lean
structure Volume where
  private mk ::
  private room : Nat

namespace Volume

def clamp (n : Nat) : Volume := Volume.mk (100 - min n 100)

def ofNat? (n : Nat) : Option Volume :=
  if n <= 100 then some (Volume.mk (100 - n)) else none

def toNat (v : Volume) : Nat := 100 - v.room

def louder (v : Volume) (step : Nat) : Volume := Volume.mk (v.room - step)

def quieter (v : Volume) (step : Nat) : Volume :=
  Volume.mk (min 100 (v.room + step))

end Volume

#eval ((Volume.clamp 40).louder 70).toNat
#eval ((Volume.clamp 40).quieter 15).toNat
#eval (Volume.ofNat? 101).isSome
```

Output:

```text
100
25
false
```

The first two `#eval` lines are the same code as before, and they give the same answers (`100` and `25`). The third line shows that `101` is refused (`false`). Only the five functions inside the namespace were rewritten. If `level` had been public, every user might have read it, and a change like this would break them all.

## Common misconceptions

- **"`private` makes the data secure."** No. It hides **names** from other files. It is a rule for programmers, not protection against anything else, and in one file it does nothing.
- **"A smart constructor is enough, even if the real constructor stays public."** No. Anyone can still call the real constructor. The invariant holds only if there is no other way to make a value.
- **"Every function has to check the invariant again."** No. Functions that only **read** a value may rely on it. The work is done once, where values are made.
- **"If the type has a rule, it must hide everything."** Not always. See the next section.

## When to use it

Hide the representation when a type has a **rule** that must always hold (a range, "no duplicates", "sorted"), or when you expect the way of storing to change. For plain data without a rule, such as a name and an age, a public `structure` is simpler and enough: there is nothing to protect.

## What to take away

- An **invariant** is a rule that holds for every value of a type. Every function that *makes* a value has to keep it. A function that only *reads* a value may rely on it.
- The **interface** is what outside code may do; the **representation** is how the value is stored. Keep the representation behind the interface.
- Use a **smart constructor** for every way to make a value: `ofNat?` returns `Option` when the caller should handle bad input, `clamp` repairs it when a safe value exists.
- `structure T where private mk :: ...` makes the real constructor private. `private` fields and helper functions work the same way.
- `private` works on **names**, and the border is the **file**. Inside one file it protects nothing.
- Do not let the printed form (`Repr`) or the field names become part of what users rely on.
