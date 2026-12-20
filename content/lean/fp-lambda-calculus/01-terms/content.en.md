## A language with three building blocks

Imagine a programming language with no numbers, no text, no `if`, no loops and no variables that you can change. It has only **three kinds of expressions**. Every program in it is built from these:

| form | written | meaning |
|---|---|---|
| variable | `x` | a name |
| function | `λx. t` | a function with one parameter `x` and the result `t` |
| application | `f a` | call the function `f` with the argument `a` |

This tiny language is the **lambda calculus**. Alonzo Church invented it in the 1930s, and functional programming grows out of it. `λ` is the Greek letter lambda. In Lean the same function is written `fun x => t`, so `λx. x` is Lean's `fun x => x`. You never have to type a `λ` in this course: it only appears in the text, as a short way to write terms.

Every expression of the language is called a **term**. Some examples:

- `x` is a variable.
- `λx. x` is the function that gives back its argument (the identity).
- `(λx. x) y` calls the identity with the argument `y`.
- `λx. λy. x` is a function that takes `x` and returns a function that takes `y` and gives back `x`.

There are no functions with two parameters. A function of "two arguments" is a function that returns a function, exactly as in the lesson about currying.

## Two reading rules

To save brackets, there are two rules:

1. **Application groups to the left.** `f a b` means `(f a) b`. This is the same rule as in Lean: `add 5 3` means `(add 5) 3`.
2. **A function body reaches as far to the right as possible.** `λx. f x` means `λx. (f x)`, and not `(λx. f) x`. Use brackets when you want to stop the body early.

## A term is a tree

Each term has one tree, and the two rules decide which one. Here is `λx. λy. x y`. The rules say that the body of `λx` is everything to its right, and `x y` is one application:

```figure
{"type":"tree","alt":"The term lambda x, lambda y, x y as a tree. The top node is the function lambda x with one child, the function lambda y. Below it is an application node with the two variables x and y.","trees":[{"title":"λx. λy. x y","root":["λx",["λy",["app","x","y"],null],null]}],"caption":"A node with one child is a function: its child is the body. An application has two children: the function and the argument."}
```

Brackets change the tree. Both terms below contain the same symbols, but they are different terms:

```figure
{"type":"tree","alt":"Two trees. On the left, lambda x with the body x y: the application is inside the function. On the right, the application of the function lambda x. x to the argument y: the function is inside the application.","trees":[{"title":"λx. x y","root":["λx",["app","x","y"],null]},{"title":"(λx. x) y","root":["app",["λx","x",null],"y"]}],"caption":"On the left the whole `x y` is the body. On the right the function `λx. x` is called with `y`."}
```

**A common mistake from other languages:** `x` is not a box that holds a value and can be changed. There is no assignment. In `λx. t`, the name `x` only stands for "whatever argument this function receives later".

## Terms in Lean

A term is a recursive type with three constructors, one for each form. Here is the type that this whole topic uses:

```lean
inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

#eval Term.var "x"
#eval Term.lam "x" (Term.var "x")
#eval Term.app (Term.lam "x" (Term.var "x")) (Term.var "y")
```

Output:

```text
Term.var "x"
Term.lam "x" (Term.var "x")
Term.app (Term.lam "x" (Term.var "x")) (Term.var "y")
```

The names are plain `String` values. `fn` is the function part of an application, `arg` is its argument. `deriving Repr, BEq` lets Lean print terms and compare them with `==`, as in the data topic.

Writing `Term.` all the time is long. The line `open Term` lets you write `var`, `lam` and `app` without it. We use it from now on:

```lean
inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

open Term

def identity : Term := lam "x" (var "x")
def constFirst : Term := lam "x" (lam "y" (var "x"))

#eval identity
#eval app identity (var "y") == app identity (var "y")
#eval identity == constFirst
```

Output:

```text
Term.lam "x" (Term.var "x")
true
false
```

## Printing a term: render

`Term.lam "x" (...)` is hard to read. A function `render` turns a term into text that looks like Lean code. It puts brackets around every function and every application, so you never need the two reading rules to understand the result. The function has one arm per constructor, and calls itself on the smaller parts:

```lean
inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

open Term

def Term.render : Term -> String
  | .var x => x
  | .lam x b => "(fun " ++ x ++ " => " ++ b.render ++ ")"
  | .app f a => "(" ++ f.render ++ " " ++ a.render ++ ")"

def identity : Term := lam "x" (var "x")
def constFirst : Term := lam "x" (lam "y" (var "x"))

#eval identity.render
#eval constFirst.render
#eval (app (app constFirst (var "a")) (var "b")).render
```

Output:

```text
"(fun x => x)"
"(fun x => (fun y => x))"
"(((fun x => (fun y => x)) a) b)"
```

The third term is `(λx. λy. x) a b`. By the left rule it is `((λx. λy. x) a) b`, and `render` shows exactly these brackets. The operator `++` joins two strings.

## Counting nodes: size

The size of a term is the number of nodes in its tree. A variable is one node. A function is one node plus the nodes of its body. An application is one node plus the nodes of its two parts:

```lean
inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

open Term

def Term.size : Term -> Nat
  | .var _ => 1
  | .lam _ b => 1 + b.size
  | .app f a => 1 + f.size + a.size

#eval (lam "x" (lam "y" (app (var "x") (var "y")))).size
#eval (var "z").size
```

Output:

```text
5
1
```

The first term is `λx. λy. x y`, the tree above: two function nodes, one application node and two variables make five. `size` and `render` show the pattern for this whole topic: **one arm for each of the three forms, and a recursive call for every smaller term**.

## What to take away

- The lambda calculus has three kinds of terms: variables, functions `λx. t`, and applications `f a`. Nothing else.
- Application groups to the left, and a function body reaches as far right as it can.
- A term is a tree. Brackets decide which tree you get.
- In Lean the type `Term` has one constructor for each form, and every function on terms has one arm for each.
