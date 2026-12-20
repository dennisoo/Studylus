## One of several shapes

A structure says "this **and** this **and** this". Many things in a program are different: a traffic light is red **or** yellow **or** green. A tram ticket is a child ticket **or** an adult ticket **or** a group ticket. A value is exactly one of the options.

An `inductive` type lists the options. Each option is a **constructor**.

```lean
inductive Weather where
  | sunny
  | cloudy
  | rainy
  deriving Repr, BEq

#eval Weather.rainy
#eval Weather.sunny == Weather.rainy
```

Output:

```text
Weather.rainy
false
```

This kind of type is called an enumeration. `Weather.sunny` is a value of type `Weather`, and there are no other values.

## Constructors can carry data

A constructor can have parameters. Then each option brings its own data.

```lean
inductive Ticket where
  | child
  | adult
  | group (people : Nat)
  deriving Repr, BEq

#eval Ticket.group 4
#eval Ticket.child == Ticket.adult
```

Output:

```text
Ticket.group 4
false
```

A `group` ticket knows how many people it is for. A `child` ticket has no extra data.

## Taking a value apart with `match`

To use a value that is "one of several", ask which one it is. `match` has one arm per constructor, written `| pattern => result`. The pattern can name the data, so that the arm can use it.

```figure
{"type":"flow","yes":"yes","no":"no","alt":"A match on a ticket asks which constructor it is. A child ticket costs 5, an adult ticket costs 10, and a group ticket costs 8 times the number of people.","steps":[{"ask":"Is it `child`?","then":"5"},{"ask":"Is it `adult`?","then":"10"},{"ask":"Is it `group n`?","then":"8 * n"}]}
```

```lean
inductive Ticket where
  | child
  | adult
  | group (people : Nat)
  deriving Repr, BEq

def Ticket.price (t : Ticket) : Nat :=
  match t with
  | .child => 5
  | .adult => 10
  | .group n => 8 * n

#eval Ticket.price .adult
#eval (Ticket.group 4).price
```

Output:

```text
10
32
```

`.adult` is short for `Ticket.adult`. Lean knows from the type of the argument which type is meant, so you can leave the type name out. In the last arm, `n` is a new name for the number inside the group ticket. It exists only in that arm.

## The wildcard `_`

If several constructors get the same result, a `_` arm covers all the rest. Lean tries the arms from top to bottom and uses the **first** one that fits, so the `_` arm must come last.

```lean
inductive Weather where
  | sunny
  | cloudy
  | rainy
  deriving Repr, BEq

def Weather.needsUmbrella (w : Weather) : Bool :=
  match w with
  | .rainy => true
  | _ => false

#eval Weather.needsUmbrella .rainy
#eval Weather.needsUmbrella .cloudy
```

Output:

```text
true
false
```

If you put `| _ => false` first, the arm for `.rainy` could never be reached. Lean reports this as an error ("Redundant alternative"), so you notice.

## Lean checks that you handled every case

What if an arm is missing? This code is wrong on purpose:

```text
def Ticket.price (t : Ticket) : Nat :=
  match t with
  | .child => 5
  | .adult => 10
```

Lean refuses it:

```text
error: Missing cases:
(group _)
```

A function must give a result for every possible input. The message tells you which case you forgot. This is a big help: if you add a new constructor to a type later, Lean points to every `match` that needs a new arm.

Be careful with `_`: it also hides new constructors. A `match` with a `_` arm still compiles after you add a constructor, and the new case silently gets the wildcard's result.

## A value that may be missing: `Option`

Sometimes a function has no answer. Dividing by zero is one example. Instead of making up a result like `0`, the result type says: "maybe there is a value". This is the type `Option Nat`. It is an inductive type with two constructors:

- `none` means: no value.
- `some x` means: here is a value, `x`.

```figure
{"type":"cells","alt":"The type Option Nat has two kinds of value. none holds nothing. some 3 holds the number 3 inside a box.","rows":[{"label":"none","items":["none"],"dim":[0],"note":"no value"},{"label":"some 3","items":["some",3],"on":[1],"note":"a value, wrapped"}]}
```

```lean
def safeDiv (a b : Nat) : Option Nat :=
  if b == 0 then none else some (a / b)

def describe (r : Option Nat) : String :=
  match r with
  | none => "no result"
  | some n => s!"result {n}"

#eval safeDiv 7 2
#eval safeDiv 7 0
#eval describe (safeDiv 7 2)
#eval describe (safeDiv 7 0)
```

Output:

```text
some 3
none
"result 3"
"no result"
```

You cannot use an `Option Nat` as if it were a `Nat`. To get the number out, you have to say what happens in the `none` case too, for now with `match`. So nobody forgets the "no value" case.

## "And" versus "or"

```figure
{"type":"cells","alt":"A structure holds all of its fields at the same time. A value of an inductive type is exactly one of its constructors, for example the group ticket and not child or adult.","rows":[{"label":"structure: and","items":["title","pages","available"],"on":[0,1,2],"note":"all fields at once"},{"label":"inductive: or","items":["child","adult","group 4"],"on":[2],"dim":[0,1],"note":"exactly one constructor"}]}
```

| | `structure` | `inductive` |
|---|---|---|
| Meaning | this **and** this | this **or** this |
| A value has | every field | exactly one constructor |
| Technical name | product type | sum type |

Because a value is only ever one constructor, wrong states cannot even be written down. A `Ticket` cannot be a child ticket and a group ticket at once. With a structure holding `isChild : Bool` and `isGroup : Bool`, you could write both as `true`, and then every function has to deal with that nonsense. Choosing the right type removes that whole class of mistakes.
