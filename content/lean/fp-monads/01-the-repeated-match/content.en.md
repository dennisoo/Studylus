## A job with three steps that can fail

A depot reads parcel labels. A label is a text like `north:12`: the delivery zone, a colon, and the weight in kilograms. The price is the rate of the zone times the weight. Three things can go wrong, one after the other:

1. The text has no colon, or more than one. It cannot be split.
2. The zone is not one we deliver to. There is no rate.
3. The weight is not a whole number, for example `north:heavy`.

Each step either gives a result or fails. `Option` is the type for that: `some x` is a result, `none` says "no result". Step 3 is `String.toNat?`: it reads a whole number from a text, and gives `none` if the text is not one. The other two steps are small functions that we write.

## Chaining them with match

The price needs all three results. Each step may fail, so each result has to be taken apart with `match` before the next step can start. `label.splitOn ":"` splits the label at every colon, so `"north:12"` gives `["north", "12"]`. The test `zone == "north"` compares two texts.

```lean
def splitLabel (label : String) : Option (String × String) :=
  match label.splitOn ":" with
  | [zone, weight] => some (zone, weight)
  | _ => none

def zoneRate (zone : String) : Option Nat :=
  if zone == "north" then some 3 else if zone == "south" then some 5 else none

def price (label : String) : Option Nat :=
  match splitLabel label with
  | none => none
  | some (zone, weightText) =>
    match zoneRate zone with
    | none => none
    | some rate =>
      match weightText.toNat? with
      | none => none
      | some kg => some (rate * kg)

#eval price "north:12"
#eval price "south:2"
#eval price "north"
#eval price "moon:3"
#eval price "south:heavy"
```

Output:

```text
some 36
some 10
none
none
none
```

It works, and it is correct. But look at its shape. The arm `| none => none` appears three times, and the code walks to the right with every step. With a fourth step it would be one more level. The program is not hard, but most of what you read is the same plumbing again and again.

## The pattern

Look only at what each `match` does:

```text
match STEP with
| none => none               -- failed: pass the failure on
| some x => REST WITH x      -- worked: continue with the value
```

There are exactly two cases. If the step failed, the whole result is `none`, and nothing after it runs. If it worked, we continue, and the rest of the program may use `x`. The only parts that differ between the three matches are `STEP` (what is tried) and `REST` (what comes next). The rest of the program is a function of `x`. That means we can pass it as an argument, like any function you know from `map` and `filter`.

```figure
{"type": "flow", "alt": "The questions that price asks, in order. Does splitting the label fail? Then the result is none. Does the zone lookup fail? Then the result is none, and the weight is never read. For the label moon:3 this is where it ends. Does reading the weight fail? Then the result is none. If nothing failed, the result is some of rate times kg.", "yes": "yes", "no": "no", "steps": [{"ask": "Does splitting the label fail?", "then": "none"}, {"ask": "Does the zone lookup fail?", "then": "none", "on": true}, {"ask": "Does reading the weight fail?", "then": "none"}], "otherwise": "some (rate * kg)", "caption": "The label `moon:3` ends at the second question. Its weight is never read."}
```

## Our own function: andThen

We pull the pattern out into a function. It takes the result of a step, and a function that says what comes next:

```lean
def andThen {α β : Type} (step : Option α) (next : α -> Option β) : Option β :=
  match step with
  | none => none
  | some x => next x

#eval andThen (some 4) (fun x => some (x + 1))
#check @andThen
```

Output:

```text
some 5
@andThen : {α β : Type} → Option α → (α → Option β) → Option β
```

Read the type. `next` is a function from a plain `α` to `Option β`: it gets the **value**, not the `Option`. The function `andThen` takes care of the case that there is no value. Now `price` without the repeated matches:

```lean
def splitLabel (label : String) : Option (String × String) :=
  match label.splitOn ":" with
  | [zone, weight] => some (zone, weight)
  | _ => none

def zoneRate (zone : String) : Option Nat :=
  if zone == "north" then some 3 else if zone == "south" then some 5 else none

def andThen {α β : Type} (step : Option α) (next : α -> Option β) : Option β :=
  match step with
  | none => none
  | some x => next x

def price (label : String) : Option Nat :=
  andThen (splitLabel label) (fun (zone, weightText) =>
    andThen (zoneRate zone) (fun rate =>
      andThen weightText.toNat? (fun kg =>
        some (rate * kg))))

#eval price "north:12"
#eval price "moon:3"
#eval price "south:heavy"
```

Output:

```text
some 36
none
none
```

Same results. The failure case now appears once, inside `andThen`, and nowhere else. In `price` you read only what the job is: split, look up the rate, read the weight, multiply. The last line `some (rate * kg)` is the only place that can use all three values, and it is the only one that does not need a check, because by then all steps worked.

(`fun (zone, weightText) => ...` takes the pair apart in the parameter. A pattern is allowed there.)

## The same for Except

`Option` says only that something failed. For the reader of an error you want to say what. In the interpreter lesson you used `Except String`, where the failure carries a message. Here are the three steps again, with messages:

```lean
def splitLabel (label : String) : Except String (String × String) :=
  match label.splitOn ":" with
  | [zone, weight] => .ok (zone, weight)
  | _ => .error "label needs exactly one colon"

def zoneRate (zone : String) : Except String Nat :=
  match zone with
  | "north" => .ok 3
  | "south" => .ok 5
  | _ => .error ("unknown zone " ++ zone)

def readWeight (text : String) : Except String Nat :=
  match text.toNat? with
  | some kg => .ok kg
  | none => .error ("not a weight: " ++ text)

def andThen {α β : Type} (step : Except String α) (next : α -> Except String β) : Except String β :=
  match step with
  | .error m => .error m
  | .ok x => next x

def price (label : String) : Except String Nat :=
  andThen (splitLabel label) (fun (zone, weightText) =>
    andThen (zoneRate zone) (fun rate =>
      andThen (readWeight weightText) (fun kg =>
        .ok (rate * kg))))

#eval price "north:12"
#eval price "north"
#eval price "moon:3"
#eval price "south:heavy"
```

Output:

```text
Except.ok 36
Except.error "label needs exactly one colon"
Except.error "unknown zone moon"
Except.error "not a weight: heavy"
```

Compare this `andThen` with the one for `Option`. Only the failing arm differs: `| .error m => .error m` instead of `| none => none`. It passes on the message instead of nothing. The shape of `price` has not changed at all. That is a sign that we found something real: the idea "do a step; if it failed, pass the failure on; otherwise continue" does not depend on what a failure looks like.

## The names in the library

Both functions exist in Lean already, and you should use those instead of your own:

- `Option.bind` is our `andThen` for `Option`, and `Except.bind` is the one for `Except`. You can write it as a method: `step.bind next`.
- The operator `>>=` (read: "bind") is the same function as an infix operator. `x >>= f` works for `Option`, for `Except`, and, as the next lesson shows, for many more types.

```lean
def splitLabel (label : String) : Option (String × String) :=
  match label.splitOn ":" with
  | [zone, weight] => some (zone, weight)
  | _ => none

def zoneRate (zone : String) : Option Nat :=
  if zone == "north" then some 3 else if zone == "south" then some 5 else none

def price (label : String) : Option Nat :=
  splitLabel label >>= fun (zone, weightText) =>
    zoneRate zone >>= fun rate =>
      weightText.toNat? >>= fun kg =>
        some (rate * kg)

#eval price "south:7"
#eval price "moon:7"
```

Output:

```text
some 35
none
```

The `fun` after `>>=` reaches as far to the right as it can, so no closing brackets are needed. The method form `(zoneRate zone).bind fun rate => ...` gives the same result.

## Why not map?

You know `map` from lists: apply a function to every item. `Option` has a `map` too: it applies a function to the value inside, if there is one. Compare the two types. `Option.map` takes the function first, while `Option.bind` takes the option first.

```text
Option.map  : (α -> β) -> Option α -> Option β
Option.bind : Option α -> (α -> Option β) -> Option β
```

`map` is for a step that **cannot fail**: it gets an `α` and always gives a `β`. `bind` is for a step that **can fail**: it gives an `Option β`. What happens if you use `map` with a step that can fail?

```lean
def splitLabel (label : String) : Option (String × String) :=
  match label.splitOn ":" with
  | [zone, weight] => some (zone, weight)
  | _ => none

def zoneRate (zone : String) : Option Nat :=
  if zone == "north" then some 3 else if zone == "south" then some 5 else none

def rateOfLabel (label : String) : Option (Option Nat) :=
  (splitLabel label).map (fun p => zoneRate p.1)

def rateOfLabel2 (label : String) : Option Nat :=
  (splitLabel label).bind (fun p => zoneRate p.1)

#eval rateOfLabel "north:12"
#eval rateOfLabel "moon:12"
#eval rateOfLabel "oops"
#eval rateOfLabel2 "moon:12"
```

Output:

```text
some (some 3)
some none
none
none
```

For the rate, `map` compiles, but the type is `Option (Option Nat)`, and the output `some none` is a new, confusing state: "the label could be split, and then there was no rate". Two layers of failure, and the caller has to open both. `bind` removes the extra layer: a failure in any step gives one plain `none`.

To choose: if the function you give returns an `Option`, you want `bind`. If it returns a plain value, you want `map`. A double `Option` that you did not plan is a sign that `bind` was needed.

## Misconceptions

- **"This is just a way to avoid typing the `match`."** It also changes how you read the code, and a change to what a failure means is made in one function.
- **"`andThen` runs the next step in any case."** No. If the first result is a failure, `next` is never called. That is why a failure skips all steps after it.
- **"The function after `>>=` gets an `Option`."** It gets the plain value inside. The check for `none` was already done.
- **"`map` and `bind` are two names for the same thing."** The types are different. `map` with a failing step builds `Option (Option α)`.

## What to take away

- A chain of steps that can fail has the same shape at every step: if it failed, pass the failure on; if not, continue with the value.
- The function `andThen` (in the library `Option.bind`, written `>>=`) takes a result and a function for "what comes next", and holds the failure case in one place.
- For `Except String` only the failing arm changes: the message is passed on. The code that uses it stays the same.
- `map` is for a step that cannot fail, `bind` for a step that can. `map` with a failing step gives `Option (Option α)`.
- A failure skips all steps after it, because the function for "what comes next" is never called.
