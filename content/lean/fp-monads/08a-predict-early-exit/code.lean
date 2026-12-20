def checkName (s : String) : Except String String :=
  if s.isEmpty then throw "empty name" else pure s

def checkAge (n : Nat) : Except String Nat :=
  if n < 18 then throw s!"too young: {n}" else pure n

def register (name : String) (age : Nat) : Except String String := do
  let n <- checkName name
  let a <- checkAge age
  pure s!"{n} ({a})"

def sloppy (age : Nat) : Except String Nat := do
  let r := checkAge age
  match r with
  | .ok a => pure (a + 100)
  | .error _ => pure 0

def strict (age : Nat) : Except String Nat := do
  let a <- checkAge age
  pure (a + 100)

def firstTwo (xs : List Nat) : Option Nat := do
  let a <- xs.head?
  let b <- xs.tail.head?
  pure (a * b)

#eval register "Ada" 30
#eval register "" 12
#eval register "Bo" 12
#eval sloppy 5
#eval strict 5
#eval firstTwo [4, 5, 6]
