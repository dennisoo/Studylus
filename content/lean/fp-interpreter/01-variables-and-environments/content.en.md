## A program is a tree, and a tree is data

You have written functions that work on lists and trees. Now we write a function that works on *programs*. An **interpreter** takes a program and runs it. For that, the program must be a value that a function can look at.

Take this small program:

```text
let x = 2 in x * (x + 1)
```

It means: let `x` be `2`, and then calculate `x * (x + 1)` with it. As text it is a row of characters. But its meaning has a **shape**: a `let` with a value (`2`) and a body (`x * (x + 1)`), and the body is a product of two parts, and so on. The shape is a tree:

```figure
{"type":"tree","alt":"The program let x equals 2 in x times (x plus 1) as a tree. The root is the let for x. Its left child is the number 2. Its right child is the product. The product has the variable x on the left and the sum on the right. The sum has the variable x and the number 1.","trees":[{"title":"let x = 2 in x * (x + 1)","root":["let x","2",["*","x#1",["+","x#2","1"]]]}],"caption":"The two `x` leaves are different places in the tree."}
```

In Lean, a tree like this is an `inductive` type with one constructor for each kind of node:

```lean
inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | mul (a b : Expr)
  | letIn (name : String) (value body : Expr)
  deriving Repr

def sample : Expr :=
  .letIn "x" (.num 2) (.mul (.var "x") (.add (.var "x") (.num 1)))

#eval sample
```

Output:

```text
Expr.letIn "x" (Expr.num 2) (Expr.mul (Expr.var "x") (Expr.add (Expr.var "x") (Expr.num 1)))
```

`sample` is just a value, like a list, and Lean can print it. We write the trees by hand here; turning text into a tree (parsing) is another topic. Note that `.var "x"` is not a box with a number inside. It is only the *name* `x`. Which number belongs to it is not part of the tree.

## Where do the values of names live?

The interpreter has to remember which name stands for which number. It keeps a list of pairs `(name, value)`. This list is called the **environment**. The rule is: **the newest pair is at the front**. To find a name, look from the front and take the first pair that fits.

```figure
{"type":"chain","alt":"An environment as a chain of three cells: x equals 10, y equals 2, x equals 1. The first cell, x equals 10, is marked: it is the one that a search for x finds.","chains":[{"label":"environment","items":["x = 10","y = 2","x = 1"],"on":[0]}],"caption":"Searching for `x` finds the first cell. The old `x = 1` is still in the list, but it is hidden."}
```

```lean
def lookup (env : List (Prod String Int)) (x : String) : Option Int :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

#eval lookup [("x", 10), ("y", 2), ("x", 1)] "x"
#eval lookup [("x", 10), ("y", 2), ("x", 1)] "y"
#eval lookup [("x", 10), ("y", 2), ("x", 1)] "z"
```

Output:

```text
some 10
some 2
none
```

`Prod String Int` is the type of a pair of a text and a number; `(y, v) :: rest` takes the first pair of the list apart. The result is an `Option Int`: `some value` if the name is found, `none` if it is not. A name that is not in the environment has no value, and the interpreter must say so.

## Evaluating: the environment goes along

Now the function `eval`. It gets the environment and an expression, and gives `some number` or `none`. The environment is an extra argument that every call passes on. We give the list type a shorter name with `abbrev`: `Env` and `List (Prod String Int)` are the same type.

```lean
inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | mul (a b : Expr)
  | letIn (name : String) (value body : Expr)
  deriving Repr

abbrev Env := List (Prod String Int)

def lookup (env : Env) (x : String) : Option Int :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

def eval (env : Env) (e : Expr) : Option Int :=
  match e with
  | .num n => some n
  | .var x => lookup env x
  | .add a b =>
    match eval env a, eval env b with
    | some x, some y => some (x + y)
    | _, _ => none
  | .mul a b =>
    match eval env a, eval env b with
    | some x, some y => some (x * y)
    | _, _ => none
  | .letIn x v b =>
    match eval env v with
    | none => none
    | some r => eval ((x, r) :: env) b

def sample : Expr :=
  .letIn "x" (.num 2) (.mul (.var "x") (.add (.var "x") (.num 1)))

#eval eval [] sample
```

Output:

```text
some 6
```

Each arm says what one kind of node means. A number is itself. A name is looked up. For a sum, calculate both parts and look at the two results together. Only if both are `some`, the sum has a value. If one of them is `none`, the sum is `none` as well: that is what the arm `_, _ => none` does. (A shorter way to pass `none` on comes later in the course.)

The interesting arm is `letIn`. Calculate the value `v` first. Then calculate the body `b` with a **new environment**: the pair `(x, r)` in front of the old one. Here is the run of `sample`, step by step:

```figure
{"type":"steps","alt":"The evaluation of the sample program. It starts with an empty environment. The let adds x equals 2. Then the product looks up x twice and the result is 6.","steps":[{"text":"eval [] (let x = 2 in x * (x + 1))","mark":"let x = 2 in x * (x + 1)","note":"the value 2 is calculated, the pair x = 2 goes to the front"},{"text":"eval [x = 2] (x * (x + 1))","mark":"x * (x + 1)"},{"text":"2 * eval [x = 2] (x + 1)","mark":"x + 1","note":"lookup finds x = 2"},{"text":"2 * (2 + 1)","mark":"2 + 1","note":"lookup finds x = 2 again"},{"text":"2 * 3","mark":"2 * 3"},{"text":"6"}]}
```

## Shadowing: the same name twice

What if a name is bound twice? Look at this program:

```text
let x = 1 in (let x = 2 in x) + x
```

There are two `let x`. The inner one gives `x` the value `2`, but only for its own body, which is just the `x` in the brackets. The last `x` is outside of the inner `let`. It still means the outer `x`, which is `1`. So the result is `2 + 1 = 3`. We say the inner `x` **shadows** the outer one, as long as the inner `let` lasts. The part of the program where a binding is valid is its **scope**.

The interpreter in the next block is the one from above. Only `mul` is left out, because these programs do not need it. The new part starts at `def shadow`.

```lean
inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | letIn (name : String) (value body : Expr)

abbrev Env := List (Prod String Int)

def lookup (env : Env) (x : String) : Option Int :=
  match env with
  | [] => none
  | (y, v) :: rest => if x == y then some v else lookup rest x

def eval (env : Env) (e : Expr) : Option Int :=
  match e with
  | .num n => some n
  | .var x => lookup env x
  | .add a b =>
    match eval env a, eval env b with
    | some x, some y => some (x + y)
    | _, _ => none
  | .letIn x v b =>
    match eval env v with
    | none => none
    | some r => eval ((x, r) :: env) b

def shadow : Expr :=
  .letIn "x" (.num 1) (.add (.letIn "x" (.num 2) (.var "x")) (.var "x"))

def outside : Expr :=
  .add (.letIn "x" (.num 5) (.var "x")) (.var "x")

#eval eval [] shadow
#eval eval [] outside
#eval eval [("x", 10)] outside
#eval eval [] (.letIn "x" (.var "y") (.num 1))
```

Output:

```text
some 3
none
some 15
none
```

The second program has no value in the empty environment: the last `x` is outside of the `let`, so nobody has defined it. In the third line the environment already has `x = 10`, so the last `x` finds that, and the result is `5 + 10 = 15`.

The fourth program never uses `x`, but its value `y` has to be calculated anyway, and `y` does not exist. The `none` travels up through every arm that waits for it, so the whole program has no value, even when the missing name is deep inside.

## Why the scope ends by itself

If you know Python or Java, you may ask: where does the program *undo* the inner `x = 2` after the inner `let` is done? It does not. There is nothing to undo. A `let` never changes the environment. It makes a **new list** that has one more pair in front, and gives it to the call for the body. The old list is still there, and the call that is waiting for the result keeps using it:

```figure
{"type":"chain","alt":"Two environments that share their end. The old environment has one cell, x equals 1. The new environment has the cell x equals 2 in front of it and then joins the cell x equals 1.","chains":[{"label":"outer environment","items":["x = 1"]},{"label":"environment of the inner body","items":["x = 2"],"into":0}],"caption":"The new list is one cell in front of the old one. The old list is not touched."}
```

This is the same fact as in the first topics: values do not change. The environment is a value, so passing a bigger one down a call cannot harm the one that stayed up. The scope ends because the call for the body ends.

## What to take away

- An interpreter works on a program that is stored as a tree: an `inductive` type with one constructor for each kind of node.
- The **environment** is a list of pairs, newest first. `lookup` takes the first pair that fits, so a newer binding hides an older one.
- `eval` takes the environment as an argument and passes it to every call. A `let` calculates its value, then calls `eval` for the body with a longer list.
- A binding ends with its body, because the longer list exists only in that call. No undo is needed. In the imperative style a variable is a place that is overwritten; here a name is a pair that is added and later simply not passed on.
- A name that is not in the environment gives `none`, and every arm that needs the value passes the `none` on.
