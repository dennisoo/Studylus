## One file is not enough

In lesson 1 we saw that `private` only protects across **files**. A program that stays in one file has no borders at all. As soon as a program grows, you want borders: parts that can be read, tested and changed alone. In Lean the unit for this is the **module**, and a module is a file.

A **module** is a Lean file. The file `Duration.lean` is the module `Duration`. Another file uses it with `import Duration` in its first line. The rules:

- `import` lines come first in the file, before any other command.
- The module name is the file name without `.lean`. In Studylus the files of an exercise lie in one folder, so a file `Stock.lean` is imported with `import Stock`, and its name starts with a letter.
- Lean checks a module before the modules that import it. Because of that, imports cannot form a **circle**: if `A` imports `B` and `B` imports `A`, neither can be checked first.

## A small program in three modules

A music player has tracks with lengths. We use three files. First the module with the data type `Duration`. Its constructor and its field are `private`, so the only ways to make or read a `Duration` are the public functions:

```text
-- Duration.lean
structure Duration where
  private mk ::
  private secs : Nat
  deriving BEq, Ord

namespace Duration

private def pad (n : Nat) : String :=
  if n < 10 then "0" ++ toString n else toString n

def ofSeconds (n : Nat) : Duration := Duration.mk n

def ofMinSec (m s : Nat) : Option Duration :=
  if s < 60 then some (Duration.mk (m * 60 + s)) else none

def seconds (d : Duration) : Nat := d.secs

instance : Add Duration where
  add a b := Duration.mk (a.secs + b.secs)

instance : ToString Duration where
  toString d := s!"{d.secs / 60}:{pad (d.secs % 60)}"

end Duration
```

The second file uses it for a track and a playlist:

```text
-- Playlist.lean
import Duration

structure Track where
  title : String
  length : Duration

structure Playlist where
  tracks : List Track

namespace Playlist

def total (p : Playlist) : Duration :=
  p.tracks.foldl (fun acc t => acc + t.length) (Duration.ofSeconds 0)

def titles (p : Playlist) : List String :=
  p.tracks.map (fun t => t.title)

end Playlist
```

The third file is the program that uses the playlist:

```text
-- Evening.lean
import Playlist

def opener : Track := Track.mk "Dawn" (Duration.ofSeconds 185)
def closer : Track := Track.mk "Dusk" (Duration.ofSeconds 241)
def evening : Playlist := Playlist.mk [opener, closer]

#eval evening.titles
#eval toString evening.total
```

Lean checks the three files in this order, and `Evening.lean` prints:

```text
["Dawn", "Dusk"]
"7:06"
```

(185 + 241 = 426 seconds, which is 7 minutes and 6 seconds.) The files depend on each other in one direction only:

```figure
{"type": "graph", "alt": "A directed graph of three modules. Evening imports Playlist. Playlist imports Duration. There is no arrow back.", "graphs": [{"title": "imports", "directed": true, "edges": [["Evening", "Playlist"], ["Playlist", "Duration"]]}], "caption": "Arrows point from the module that imports to the module that is imported. Lean builds Duration first, then Playlist, then Evening."}
```

Two details about names:

- `Evening.lean` imports only `Playlist`, yet it uses `Duration.ofSeconds`. In an ordinary Lean file, the imports of an imported module are available too. (Lean also has a newer module system with a `module` header, where this is stricter. We use ordinary files.)
- An import makes the names available **with their full name**: `Playlist.total`. With `open Playlist` you may write `total`. The command `open Playlist in` before one command does it only for that command.

## Now `private` is a wall

Let `Bad.lean` import the playlist and try to go around the interface:

```text
-- Bad.lean
import Playlist

#eval Duration.pad 5
#eval (Duration.mk 90).seconds
def sneaky (d : Duration) : Nat := d.secs
```

Lean reports:

```text
Bad.lean:4:6: error: Unknown constant `Duration.pad`
Bad.lean:5:7: error: Unknown constant `Duration.mk`
Bad.lean:6:35: error: Field `secs` from structure `Duration` is private
```

The helper, the constructor and the field are all out of reach. Everything that can make a wrong `Duration` is inside one file, which is short enough to review. Everything outside works only with the public functions.

Look at what the interface still gives: `ofSeconds`, `ofMinSec`, `seconds`, `+` and `toString`. If we later store the duration in milliseconds, or as minutes and seconds, `Playlist.lean` and `Evening.lean` do not change. This is the same as the swap of the representation in lesson 1, but now Lean enforces it.

## Names that clash

Two modules may use the same name. If both put it at the top level and it is not `private`, importing both fails. (`private` names of two files never clash.)

```text
-- A.lean: def helper : Nat := 1
-- B.lean: def helper : Nat := 2
-- C.lean:
import A
import B

C.lean:1:0: error: import B failed, environment already contains 'helper' from A
```

So each module should put its names into its own **namespace**, as `Duration` and `Playlist` do. Then they are `A.helper` and `B.helper`, and both can be imported. If you also `open A B`, then the short name `helper` is ambiguous and Lean says so, and you write `A.helper` yourself. A good habit: `open` only inside the command or the section that needs it.

## Circles

What if `Duration.lean` wanted to show a `Playlist`, and so imported `Playlist`? Then each file waits for the other. The build tool Lake stops with `build cycle detected` and the single file says `bad import 'Playlist'`. In Studylus you see the message `These files import each other in a circle`, and the files in the circle are listed.

A circle is not a problem of Lean. It tells you that two modules are **tied together**. The usual ways out:

- Put the part that both need into a **third module** that both import, below them. For example the type `Duration`, which `Track` and `Playlist` both need, lives in its own file.
- Turn one direction around with a **class**. The lower module defines a class and works with `[C α]`. The upper module makes the instance. The lower module then knows the interface, but not the instances.
- Or the two modules are really one module. Merge them.

## How to choose the borders

There is no formula, but these questions help.

1. **What is likely to change?** Put it behind a border, in a module whose interface does not mention it. Representations of data and the way text is shown are typical.
2. **What belongs together?** Data and the functions that keep its invariant belong in one module, because they must be reviewed together. A type and its smart constructors are never in different files.
3. **Is the interface small?** Count what you export. Every public name is a promise. A small interface is easy to keep.
4. **Do the arrows point one way?** Draw the imports. General things (types, classes) are at the bottom, specific things (the program) at the top. If you cannot draw it without a circle, move something down.
5. **Can you test it alone?** A module that needs the whole program to run is probably too big, or too tied.

Too many modules also cost: each import is something to keep in mind, and a file with ten lines may not deserve a name. Start with few modules, and split when a part has its own reason to change.

## Common misconceptions

- **"`import` copies the code of the other file."** No. Lean checks the other file first and then uses its result. Changing the other file means checking both again.
- **"`private` also works inside one file, if I put the code in another `namespace`."** No. The border is the file, not the namespace.
- **"More files are always better."** No. Every border has a price. A module should have a reason of its own: a rule to keep, a part that changes for its own reasons, or code that other parts share.

## Modules in the Studylus exercises

Some exercises in this topic have several files. The tabs above the editor show them: the main file first, then the others. A file marked `read only` you can read but not change. The main file imports the others with `import Stock`, the way you saw here. The tests are placed at the end of the main file, so they can only use what the main file can use: the public interface. If you write code that goes around a `private` wall, Lean reports an error, and the exercise does not count as solved.

## What to take away

- A module is a file; `import Name` at the top uses another file. Imports must not form a circle.
- `private` hides a name from other files. In one file it hides nothing, so a real border needs a second file.
- Put each module's names in a **namespace**, so that two modules can be imported together.
- Draw the imports as arrows. They should point from the program to the general parts, never back.
- Choose borders around what changes together, keep the interface small, and hide what is likely to change.
- To break a circle: move the shared part down, or turn one side around with a class.
