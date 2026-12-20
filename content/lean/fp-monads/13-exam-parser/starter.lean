structure Parser (α : Type) where
  run : List Char -> Option (α × List Char)

def Parser.fail {α : Type} : Parser α :=
  Parser.mk (fun _ => none)

instance : Monad Parser where
  pure x := sorry
  bind p f := sorry

def item : Parser Char :=
  Parser.mk (fun input =>
    match input with
    | [] => none
    | c :: rest => some (c, rest))

def sat (p : Char -> Bool) : Parser Char := do
  let c <- item
  if p c then pure c else Parser.fail

def char (c : Char) : Parser Char :=
  sat (fun x => x == c)

def orElse {α : Type} (p q : Parser α) : Parser α :=
  Parser.mk (fun input =>
    match p.run input with
    | some r => some r
    | none => q.run input)

def manyN {α : Type} (k : Nat) (p : Parser α) : Parser (List α) :=
  sorry

def many {α : Type} (p : Parser α) : Parser (List α) :=
  sorry

def digit : Parser Nat :=
  sorry

def number : Parser Nat :=
  sorry

def numberList : Parser (List Nat) :=
  sorry

def parseNumbers (s : String) : Option (List Nat) :=
  sorry
