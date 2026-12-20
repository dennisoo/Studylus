structure Parser (α : Type) where
  run : List Char -> Option (α × List Char)

def Parser.fail {α : Type} : Parser α :=
  Parser.mk (fun _ => none)

instance : Monad Parser where
  pure x := Parser.mk (fun input => some (x, input))
  bind p f := Parser.mk (fun input =>
    match p.run input with
    | none => none
    | some (a, rest) => (f a).run rest)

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

def manyN {α : Type} : Nat -> Parser α -> Parser (List α)
  | 0, _ => pure []
  | k + 1, p =>
    let more : Parser (List α) := do
      let x <- p
      let xs <- manyN k p
      pure (x :: xs)
    orElse more (pure [])

def many {α : Type} (p : Parser α) : Parser (List α) :=
  Parser.mk (fun input => (manyN input.length p).run input)

def digit : Parser Nat := do
  let c <- sat Char.isDigit
  pure (c.toNat - '0'.toNat)

def number : Parser Nat := do
  let first <- digit
  let more <- many digit
  pure ((first :: more).foldl (fun acc d => acc * 10 + d) 0)

def commaNumber : Parser Nat := do
  let _ <- char ','
  number

def numberList : Parser (List Nat) :=
  let empty : Parser (List Nat) := do
    let _ <- char '['
    let _ <- char ']'
    pure []
  let full : Parser (List Nat) := do
    let _ <- char '['
    let first <- number
    let more <- many commaNumber
    let _ <- char ']'
    pure (first :: more)
  orElse empty full

def parseNumbers (s : String) : Option (List Nat) :=
  match numberList.run s.toList with
  | some (xs, []) => some xs
  | _ => none
