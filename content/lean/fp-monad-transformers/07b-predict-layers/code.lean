abbrev Meter := ReaderT Nat (StateT (List Nat) (Except String))

def checkLow (n : Nat) : Except String Nat :=
  if n < 50 then pure n else throw s!"{n} is too high"

def sample (x : Nat) : Meter Unit := do
  let factor <- read
  let y <- checkLow (x * factor)
  modify (fun seen => seen ++ [y])

def session : Meter Nat := do
  sample 4
  withReader (fun factor => factor + 1) (sample 4)
  sample 5
  return (<- get).length

#eval (session.run 2).run []
#eval (session.run 12).run []
#eval ((sample 3).run 10).run [1, 2]
