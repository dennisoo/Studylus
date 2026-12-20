/-- What a word counter has to offer. Other code is written against this class only. -/
class Tally (t : Type) where
  /-- A counter that has seen no word. -/
  empty : t
  /-- The counter after one more occurrence of the word. -/
  add : String -> t -> t
  /-- How often the word was seen (0 if never). -/
  count : String -> t -> Nat
  /-- How many words were seen, repeated words counted every time. -/
  total : t -> Nat
  /-- How many different words were seen. -/
  distinct : t -> Nat

namespace Tally

/-- Adds the words one after another, the first word first. -/
def addAll {t : Type} [Tally t] (words : List String) (acc : t) : t :=
  match words with
  | [] => acc
  | w :: rest => addAll rest (Tally.add w acc)

/-- A counter for a list of words. -/
def ofWords {t : Type} [Tally t] (words : List String) : t :=
  addAll words Tally.empty

/-- The number of repeated words: how many of the words were not new. -/
def repeats {t : Type} [Tally t] (c : t) : Nat :=
  Tally.total c - Tally.distinct c

end Tally

/-- First representation: remembers every word that was added, newest first. -/
structure ListTally where
  words : List String
  deriving Repr

instance : Tally ListTally where
  empty := ListTally.mk []
  add w c := ListTally.mk (w :: c.words)
  count w c := (c.words.filter (fun x => x == w)).length
  total c := c.words.length
  distinct c := c.words.eraseDups.length
