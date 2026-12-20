## Every value has a type

Think of labelled boxes: one box for whole numbers, one for text, one for yes/no answers. A **type** is the label. It tells you what kind of value is inside, and so which operations make sense. You can add two numbers. Adding a number to a yes/no answer makes no sense, and Lean refuses it *before* the program runs.

```figure
{"type":"cells","alt":"The basic types of Lean, each with a few example values.","rows":[{"label":"Nat","items":[0,1,42],"note":"natural numbers, never below 0"},{"label":"Int","items":[-3,0,7],"note":"whole numbers with a sign"},{"label":"String","items":["\"hi\"","\"\"","\"Lean\""],"note":"text"},{"label":"Bool","items":["true","false"],"note":"yes or no"},{"label":"Char","items":["'a'","'7'","'!'"],"note":"one single character"}]}
```

`Float` also exists for numbers with a decimal point (`2.5`). Its results are hard to compare exactly, so this course mostly stays with the types above.

## Asking for the type

`#check` shows the type of an expression. A plain number is a `Nat` unless you say otherwise. You say otherwise with a **type annotation**: `(3 : Int)` means "this `3` is an `Int`".

```lean
#check 3
#check (3 : Int)
#check "hi"
#check 'a'
#check 2 + 3
```

Output:

```text
3 : Nat
3 : Int
"hi" : String
'a' : Char
2 + 3 : Nat
```

## Definitions

`def` gives a name to a value. The type goes after a colon:

```lean
def answer : Nat := 42

#eval answer
```

Output:

```text
42
```

A function is a definition with parameters. Each parameter has a name and a type in parentheses, and the type of the result comes last:

```lean
def double (n : Nat) : Nat :=
  n * 2

def add (a : Nat) (b : Nat) : Nat :=
  a + b

#eval double 4
#eval add 2 3
#check add
```

Output:

```text
8
5
add (a b : Nat) : Nat
```

Lean writes `add (a b : Nat)` for two parameters of the same type. It means the same as `(a : Nat) (b : Nat)`.

## Calling a function

A call is the function name followed by the arguments, separated by spaces. There are no commas and no parentheses around the arguments: it is `add 2 3`, not `add(2, 3)`.

Function application binds tighter than any operator. So `double 2 + 3` means `(double 2) + 3`, not `double (2 + 3)`.

```lean
def double (n : Nat) : Nat :=
  n * 2

#eval double 2 + 3
#eval double (2 + 3)
```

Output:

```text
7
10
```

```figure
{"type":"steps","alt":"double 2 + 3 is read as (double 2) + 3 and evaluates to 7.","steps":[{"text":"double 2 + 3","mark":"double 2","note":"the call grabs only `2`"},{"text":"(2 * 2) + 3","mark":"2 * 2"},{"text":"4 + 3","mark":"4 + 3"},{"text":"7"}]}
```

Use parentheses when an argument is itself a call or a calculation. `double (double 3)` is `12`. Without parentheses, `double double 3` would hand the function `double` itself to `double` as its first argument, and Lean reports a type error.

A negative number as an argument needs parentheses. Without them, the `-` is read as a subtraction:

```lean
def absVal (n : Int) : Int :=
  if n < 0 then -n else n

#eval absVal (-4)
```

Output:

```text
4
```

Writing `#eval absVal -4` is wrong. Lean reads it as `absVal - 4`, the function minus 4, and reports an error like this:

```text
failed to synthesize instance of type class
  HSub (Int → Int) Nat ?m.1
```

The message looks odd, but it says what happened: Lean tried to subtract `4` from `absVal` itself, which makes no sense.

## If is an expression

`if c then a else b` is not a statement that does something. It is an expression with a value: `a` if the condition `c` is true, otherwise `b`. Two rules follow from that:

- `else` is required, because the expression needs a value in both cases.
- `a` and `b` must have the same type, because the whole `if` has one type.

```lean
def fee (age : Nat) : Nat :=
  if age < 18 then 5 else 12

#eval fee 12
#eval fee 30
```

Output:

```text
5
12
```

```figure
{"type":"flow","alt":"The expression if age < 18 then 5 else 12 picks one of two values.","yes":"yes","no":"no","steps":[{"ask":"age < 18 ?","then":"5"}],"otherwise":"12"}
```

You can chain decisions with `else if`:

```lean
def amountWord (n : Nat) : String :=
  if n == 0 then "none" else if n < 10 then "few" else "many"

#eval amountWord 0
#eval amountWord 5
#eval amountWord 50
```

Output:

```text
"none"
"few"
"many"
```

## Local names with let

`let` gives a name to a value inside one expression, so you do not compute it twice. It is not a variable that changes: the name is bound once and keeps that value.

```lean
def hypotSquared (a : Nat) (b : Nat) : Nat :=
  let aa := a * a
  let bb := b * b
  aa + bb

#eval hypotSquared 3 4
```

Output:

```text
25
```

## Trap: Nat stops at zero

A `Nat` can never be negative. So when a subtraction would go below zero, the result is `0`:

```lean
#eval 3 - 5
#eval (3 : Int) - 5
#eval 10 - 15 + 3
#eval 10 - (15 - 3)
```

Output:

```text
0
-2
3
0
```

Notice the third line: `10 - 15` is `0` first, and only then `+ 3` follows. If a result can be below zero, use `Int`.

## Trap: division

`/` on `Nat` and `Int` gives a whole number and drops the rest. `%` gives the remainder. Dividing by zero does not fail, it gives `0`.

```lean
#eval 7 / 2
#eval 7 % 2
#eval 7 / 0
#eval (-7 : Int) / 2
#eval (-7 : Int) % 2
```

Output:

```text
3
1
0
-4
1
```

For a positive divisor, `Int` division rounds *down*, so `-7 / 2` is `-4` and not `-3`. The remainder then is never negative: `-7 = 2 * (-4) + 1`.

## Strings

`++` joins two strings. `String.length` counts characters. `s!"..."` is a string with holes: whatever is inside `{ }` is computed and inserted.

```lean
#eval "ab" ++ "cd"
#eval String.length "hello"
#eval s!"2 + 3 = {2 + 3}"
#eval toString 42
#eval "n = " ++ toString 42
```

Output:

```text
"abcd"
5
"2 + 3 = 5"
"42"
"n = 42"
```

A `String` and a `Nat` cannot be joined with `++`. Turn the number into text first with `toString`, or put it in the `{ }` of an `s!` string, which does that for you.

## Booleans

`Bool` has two values, `true` and `false`. Combine them with `&&` (and), `||` (or) and `!` (not). Compare with `==` (equal), `!=` (not equal), `<`, `<=`, `>` and `>=`. `==` and `!=` give a `Bool`. Strictly speaking, `<` and the others state a *proposition* (type `Prop`), a claim that can be true or false. For numbers Lean can always decide such a claim, so wherever a `Bool` or an `if` condition is needed, it turns the claim into `true` or `false` by itself.

```lean
#eval true && false
#eval true || false
#eval !true
#eval 3 == 3
#eval 3 != 4
#eval 2 < 1 || 5 >= 5
```

Output:

```text
false
true
false
true
true
true
```

Lean also has a single `=`. It states equality as a proposition and is mostly used in proofs. In programs, compare with `==`, which asks "are these equal?" and gives a `Bool`.

## A word for it

Every expression has a **type**, and Lean checks types before anything runs. Writing the type of each parameter and of the result is not a burden. It documents the function, and it lets Lean find mismatches for you.
