## Values that belong together

A library book is more than one value. It has a title, a number of pages, and a flag that says whether it is on the shelf. You could pass three separate arguments around, but then nothing says that they belong together, and you can mix them up.

A `structure` groups them into one new type. Each part has a name (a **field**) and a type.

```figure
{"type":"cells","alt":"One book value drawn as three boxes in a row. The field names title, pages and available stand above the boxes, the values Dune, 612 and true inside them.","rows":[{"label":"a Book","items":["\"Dune\"",612,"true"],"above":["title","pages","available"],"note":"three fields, one value"}]}
```

## Defining a structure

```lean
structure Book where
  title : String
  pages : Nat
  available : Bool
  deriving Repr, BEq
```

`Book` is now a type, like `Nat` or `String`. By convention the name of a type starts with a capital letter, and field names use `camelCase`.

The last line asks Lean to write two helpers for us:

- `Repr` decides how a value is turned into text. `#eval` uses it to print a book, and so do the tests of the exercises.
- `BEq` lets us compare two books with `==`.

Without `deriving BEq`, writing `b1 == b2` is an error: Lean does not guess what "equal" means for your own type. (Lean can show a simple structure with `#eval` even without `Repr`, but the exercise tests need it, so write `deriving Repr, BEq` every time.)

## Building a value

There are three ways to write the same book. In the app, Run shows each result together with its line, like `[line 9] { title := ... }`.

```lean
structure Book where
  title : String
  pages : Nat
  available : Bool
  deriving Repr, BEq

def dune : Book := { title := "Dune", pages := 612, available := true }
def dune2 : Book := Book.mk "Dune" 612 true
def dune3 : Book := ⟨"Dune", 612, true⟩

#eval dune
#eval dune == dune2
#eval dune2 == dune3
```

Output:

```text
{ title := "Dune", pages := 612, available := true }
true
true
```

- `{ title := ..., pages := ..., available := ... }` names every field. This is the clearest form. The order of the fields does not matter.
- `Book.mk` is the **constructor**. Lean creates it for you. It takes the fields in the order of the definition.
- `⟨ ... ⟩` is a short form of the same thing. Lean also shows `→` for `->`, `λ` for `fun`, and `×` for the type of pairs. They mean exactly the same as the ASCII versions.

## Reading a field

Write the value, a dot and the field name.

```lean
structure Book where
  title : String
  pages : Nat
  available : Bool
  deriving Repr, BEq

def dune : Book := { title := "Dune", pages := 612, available := true }

#eval dune.title
#eval dune.pages + 1
```

Output:

```text
"Dune"
613
```

## Changing a value makes a new one

In Lean, values never change. If a book gets lent out, we do not edit it: we describe a **new** book that is the same, except for one field. This is what `{ b with ... }` does.

```lean
structure Book where
  title : String
  pages : Nat
  available : Bool
  deriving Repr, BEq

def dune : Book := { title := "Dune", pages := 612, available := true }
def lent : Book := { dune with available := false }

#eval dune
#eval lent
```

Output:

```text
{ title := "Dune", pages := 612, available := true }
{ title := "Dune", pages := 612, available := false }
```

The old book `dune` is still there and still available.

```figure
{"type":"cells","alt":"Two books. The first, dune, is unchanged and has available true. The second, lent, copies title and pages and has available false.","rows":[{"label":"dune","items":["\"Dune\"",612,"true"],"above":["title","pages","available"],"dim":[0,1,2],"note":"unchanged"},{"label":"lent","items":["\"Dune\"",612,"false"],"on":[2],"note":"`{ dune with available := false }`"}]}
```

## Functions on structures

A function can take a structure and return a new one. Here is a function that lends a book, and one that asks a question about it.

```lean
structure Book where
  title : String
  pages : Nat
  available : Bool
  deriving Repr, BEq

def Book.lend (b : Book) : Book :=
  { b with available := false }

def Book.isLong (b : Book) : Bool :=
  b.pages > 500

def dune : Book := { title := "Dune", pages := 612, available := true }

#eval dune.lend
#eval dune.isLong
#eval Book.isLong dune.lend
```

Output:

```text
{ title := "Dune", pages := 612, available := false }
true
true
```

The names start with `Book.`. This puts the functions into the namespace of the type. Because of this, `dune.lend` is allowed: Lean sees that `dune` has type `Book` and looks for `Book.lend`. It means exactly `Book.lend dune`. The dot notation also reads left to right, which is nice when you chain steps.

Notice that `lend` does not change `dune`. It returns a new book, and we use that result.
