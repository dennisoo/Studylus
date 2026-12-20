## Two ways to describe a calculation

Think of a spreadsheet cell with the formula `=A1 * 2`. It does not *do* anything. It *is* a value that depends on `A1`. Functional programming builds whole programs from such formulas.

Most programming you may know (Python, for example) works differently. It gives the computer a list of orders, and some orders change a variable:

```text
count = 0
count = count + 1
count = count + 1
print(count)
```

Here `count` is first `0`, then `1`, then `2`. What `count` means depends on *when* you look. To understand line 4 you must replay lines 1 to 3 in your head. This style is called *imperative*, and the orders are *statements*.

In **functional programming** a program is one big *expression*, built from smaller expressions. Every expression has exactly one value. Nothing is ever "changed". If you need a different value, you build a new one.

## Pure functions

A function is **pure** when two things are true:

- The same arguments always give the same result.
- The call does nothing else: it changes no variable, prints nothing, reads no file.

`double 21` is `42` today, tomorrow, and on every computer. That sounds boring, but it is a very strong promise.

## Values do not change

Look at this Lean code. `addOne start` does not change `start`. It gives a new value, and the old one stays as it was.

```lean
def addOne (n : Nat) : Nat :=
  n + 1

def start : Nat := 5

#eval addOne start
#eval start
```

Output:

```text
6
5
```

In Python, `count = count + 1` replaces what is stored. Here nothing is replaced, so you never have to ask "what is `start` right now?". It is `5`, always. Values you cannot change are called **immutable**.

## Evaluating by substitution

If calls only compute values, you can evaluate a program the way you evaluate algebra: take a call, replace it by the function body with the argument put in, and repeat until only a value is left.

```lean
def double (n : Nat) : Nat :=
  n * 2

#eval double (3 + 4)
```

Output:

```text
14
```

```figure
{"type":"steps","alt":"The expression double (3 + 4) is rewritten step by step until only the value 14 is left.","steps":[{"text":"double (3 + 4)","mark":"3 + 4","note":"first work out the argument"},{"text":"double 7","mark":"double 7","note":"put 7 in for `n` in the body `n * 2`"},{"text":"7 * 2","mark":"7 * 2"},{"text":"14","note":"no call left, this is the value"}]}
```

Each step is true on its own: every line has the same value as the one before. That is why you can read functional code like a maths exercise, and why you can test a function alone, without setting up the rest of the program. Pure functions also cannot disturb each other, so many of them can safely run at the same time on different processors.

## Functions are values too

A function is a value like a number. You can give it a name, and you can pass it to another function:

```lean
def double (n : Nat) : Nat :=
  n * 2

def twice (f : Nat -> Nat) (x : Nat) : Nat :=
  f (f x)

#eval twice double 5
```

Output:

```text
20
```

`Nat -> Nat` is the type of a function from `Nat` to `Nat`. Lean often shows the arrow as `→`. Lean also uses `λ` for functions, `×` for pairs and `⟨ ⟩` for constructors. These are only nicer-looking spellings. You can always type plain ASCII instead: `->` for `→`, `fun` for `λ`, `Prod Nat String` for `Nat × String`, and the constructor name (such as `Point.mk 1 2`) for `⟨1, 2⟩`. Passing functions around is the topic of a later part of this course. For now: it is allowed, and it is why this style is so flexible.

```figure
{"type":"steps","alt":"The call twice double 5 is rewritten: the function double is applied two times, giving 10 and then 20.","steps":[{"text":"twice double 5","mark":"twice double 5","note":"put `double` in for `f` and 5 for `x`"},{"text":"double (double 5)","mark":"double 5"},{"text":"double 10","mark":"double 10"},{"text":"20"}]}
```

## What Lean is

Lean 4 is a functional programming language. It is also used to check mathematical proofs, but in this course you use it as a programming language, because its types catch many mistakes before the program runs.

A Lean file is read from top to bottom. Each command is checked in order, and a name can only be used after it is defined. Two commands are useful all the time:

- `#eval expression` computes the value of an expression and shows it.
- `#check expression` does not compute anything. It shows the *type* of the expression.

```lean
def double (n : Nat) : Nat :=
  n * 2

#eval double 21
#check double
#check double 21
```

Output:

```text
42
double (n : Nat) : Nat
double 21 : Nat
```

In Studylus, **Run** shows each result together with its line, for example `[line 3] 42`. Use it after every change.

## A word for it

A function that always gives the same result for the same arguments and has no other effect is called a **pure function**. Together with immutable values, it is the base of everything in this course.
