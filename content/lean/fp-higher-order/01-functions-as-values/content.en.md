## A function is a value like any other

In Lean you can give a function a name, put it in a list, hand it to another function, or get one back as a result. A function is just a value, like `5` or `"hello"`. It only has a different kind of type.

```lean
def inc (x : Nat) : Nat := x + 1

def double : Nat -> Nat := fun x => x * 2

def steps : List (Nat -> Nat) := [inc, double]

#eval inc 4
#eval double 4
#eval steps.map (fun f => f 10)
```

Output:

```text
5
8
[11, 20]
```

`double` is written in a new way: the name, a type `Nat -> Nat`, and then a function value `fun x => x * 2` on the right of `:=`. `steps` is a list that holds two functions, and `fun f => f 10` is a function that takes a function `f` and calls it with `10`. `steps.map` calls that function once for every element of the list and collects the results; `map` gets its own lesson next.

Lean prints `→` for `->`, `λ` for `fun`, `×` for pairs and `⟨ ⟩` for some constructors. They all mean the same as the ASCII spellings. This course writes the ASCII ones, because you can type them anywhere.

## Function types

`Nat -> Nat` is the type of functions that take a `Nat` and return a `Nat`. `#check` shows the type of any value, also of a function:

```lean
def add (a b : Nat) : Nat := a + b

#check (add)
#check (fun (x : Nat) => x + 1)
```

Output:

```text
add : Nat → Nat → Nat
fun x => x + 1 : Nat → Nat
```

A function has no printed form, so `#eval add` is an error: Lean has no way to show a function. Use `#check` to look at its type, or call it.

## Currying: one argument at a time

The type of `add` has two arrows. The arrow `->` groups to the right, so

```text
Nat -> Nat -> Nat      means      Nat -> (Nat -> Nat)
```

Read it as: `add` takes one `Nat` and returns a function. That function takes the second `Nat` and returns the sum. Every Lean function takes exactly one argument. A function with "two arguments" is a function that returns a function. This is called **currying**.

```figure
{"type":"cells","alt":"The type Nat to Nat to Nat is the same as Nat to (Nat to Nat): the first arrow takes a number and gives back a function.","rows":[{"label":"as written","items":["Nat","->","Nat","->","Nat"]},{"label":"as Lean reads it","items":["Nat","->","( Nat -> Nat )"],"on":[2],"note":"the result of the first step is itself a function"}]}
```

This is why `add 5 3` needs no parentheses: it means `(add 5) 3`, because function application groups to the left.

```figure
{"type":"steps","alt":"add 5 3 is first add 5, which is a function, then that function is applied to 3.","steps":[{"text":"add 5 3","mark":"add 5","note":"means (add 5) 3"},{"text":"(add 5) 3","mark":"add 5","note":"add 5 is a function that still waits for b"},{"text":"(fun b => 5 + b) 3","mark":"(fun b => 5 + b) 3","note":"put 3 in for b"},{"text":"5 + 3"},{"text":"8"}]}
```

## Partial application

Because `add 5` is a function, you can use it on its own. Giving a function fewer arguments than its type has arrows is called **partial application**.

```lean
def add (a b : Nat) : Nat := a + b

def addFive : Nat -> Nat := add 5

#check (add 5)
#eval addFive 3
#eval [1, 2, 3].map (add 10)
```

Output:

```text
add 5 : Nat → Nat
8
[11, 12, 13]
```

`addFive` was made without writing a parameter at all. `[1, 2, 3].map (add 10)` applies the function `add 10` to every element. `map` comes in the next lesson.

## Anonymous functions

`fun x => x + 1` is a function without a name. It is written where it is needed. The part before `=>` names the parameter, the part after is the result. You can name more than one parameter, and you can call a `fun` right away:

```lean
#eval (fun x => x + 1) 4
#eval (fun a b => a * b) 6 7
```

Output:

```text
5
42
```

Very short functions have a shorthand. A dot `·` inside round brackets marks the place of a parameter:

```lean
#eval (· + 1) 4
#eval (· * 2) 4
#eval (· + ·) 2 3
#eval (· - 1) 5
#eval (1 - ·) 5
```

Output:

```text
5
8
5
4
0
```

Each `·` is one parameter, in reading order. `(· + 1)` is `fun x => x + 1`, `(· + ·)` is `fun a b => a + b`, and `(1 - ·)` is `fun x => 1 - x`, which is `0` for `x = 5` because `Nat` subtraction stops at `0`.

The middle dot `·` is a special character. In an editor with the Lean input mode you type `\.`. If that is awkward, write `fun`: it always means the same, and this course asks you to type `fun` whenever you write the function yourself. Use `·` only for very short bodies.

## A function that takes a function

A parameter can have a function type. `twice` applies the function it gets two times:

```lean
def twice (f : Nat -> Nat) (x : Nat) : Nat :=
  f (f x)

#eval twice (· + 3) 1
#eval twice (fun x => x * x) 3
```

Output:

```text
7
81
```

The function `twice` does not know what `f` does. It only knows that `f` takes a `Nat` and gives a `Nat`. Substituting step by step shows what happens:

```figure
{"type":"steps","alt":"twice (· + 3) 1 becomes (· + 3) ((· + 3) 1), then (· + 3) 4, then 4 + 3, then 7.","steps":[{"text":"twice (· + 3) 1","mark":"twice (· + 3) 1","note":"put (· + 3) in for f and 1 for x"},{"text":"(· + 3) ((· + 3) 1)","mark":"(· + 3) 1","note":"the inner call first"},{"text":"(· + 3) 4","mark":"(· + 3) 4"},{"text":"4 + 3"},{"text":"7"}]}
```

## A function that returns a function

A function can also build a new function. `compose f g` is the function that first applies `g` and then `f`:

```lean
def compose (f g : Nat -> Nat) : Nat -> Nat :=
  fun x => f (g x)

def addThenDouble : Nat -> Nat := compose (· * 2) (· + 1)

#eval addThenDouble 5
#eval (compose (· + 1) (· * 2)) 5
```

Output:

```text
12
11
```

Lean has this built in as the operator `∘`. In an editor with Lean's input mode you type it as `\comp`; the Studylus editor does not convert that, so there write `fun x => f (g x)` instead (as `compose` does above) or use the ASCII name `Function.comp`:

```lean
#eval ((· + 1) ∘ (· * 2)) 5
#eval Function.comp (· + 1) (· * 2) 5
```

Output:

```text
11
11
```

## Functions that build functions

A function that returns a function can keep the argument it was given. `adder n` is a new function that adds `n`; the `n` stays inside it:

```lean
def adder (n : Nat) : Nat -> Nat :=
  fun x => x + n

#eval adder 5 10
#eval [1, 2, 3].map (adder 100)
#check (adder 5)
```

Output:

```text
15
[101, 102, 103]
adder 5 : Nat → Nat
```

Each call `adder 5` or `adder 100` builds its own function, and each remembers its own `n`. This is the same as the two-argument function `def adder (n x : Nat) : Nat := x + n`: both have the type `Nat -> Nat -> Nat`. Which spelling you pick depends on what you want to say: a function of two arguments, or a function that builds another one.

Currying also lets you change how a function takes its arguments. `flip f` swaps the first two arguments. `Function.uncurry f` turns a function of two arguments into a function of one pair, and `Function.curry` goes back:

```lean
def addPair : Prod Nat Nat -> Nat := fun p => p.1 + p.2

#eval flip (· - ·) 1 (10 : Nat)
#eval Function.curry addPair 3 4
#eval [(1, 2), (3, 4)].map (Function.uncurry (· + ·))
```

Output:

```text
9
7
[3, 7]
```

`flip (· - ·) 1 10` is `10 - 1`, because the two arguments changed places. The pairs in the last line are values like `(1, 2)` of type `Prod Nat Nat` (Lean prints it as `Nat × Nat`); `Function.uncurry (· + ·)` turns `(1, 2)` into `1 + 2`.

## What to take away

- A function is a value, with a type like `Nat -> Nat`.
- `->` groups to the right: a function of two arguments is a function that returns a function.
- Giving fewer arguments gives a new function (partial application).
- `fun x => ...` writes a function where you need it, and `(· + 1)` is the shortest form.
- A function can build another function that remembers its argument: `adder 5` adds `5`.
- Functions can be arguments and results. Almost everything in the next lessons builds on this.
