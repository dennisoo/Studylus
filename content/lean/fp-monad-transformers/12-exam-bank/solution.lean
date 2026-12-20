abbrev Accounts := List (String × Nat)

abbrev Bank := ReaderT Nat (StateT Accounts (ExceptT String (StateM (List String))))

def journal (line : String) : Bank Unit :=
  modifyThe (List String) (fun lines => lines ++ [line])

def balance (name : String) : Bank Nat := do
  let some amount := (<- get).lookup name | throw s!"no account {name}"
  return amount

def setBalance (name : String) (amount : Nat) : Bank Unit :=
  modify (fun accounts => accounts.map (fun (n, old) => if n == name then (n, amount) else (n, old)))

def transfer (source target : String) (amount : Nat) : Bank Unit := do
  journal s!"{source} -> {target}: {amount}"
  let cost := amount + (<- read)
  let available <- balance source
  if available < cost then throw s!"{source} has only {available}"
  setBalance source (available - cost)
  setBalance target ((<- balance target) + amount)

def transferAll : List (String × String × Nat) -> Bank Nat
  | [] => pure 0
  | (source, target, amount) :: rest => do
    let worked <-
      try
        transfer source target amount
        pure 1
      catch e =>
        journal s!"failed: {e}"
        pure 0
    let others <- transferAll rest
    pure (worked + others)

def runBank {α : Type} (fee : Nat) (accounts : Accounts) (job : Bank α) :
    Except String (α × Accounts) × List String :=
  (((job.run fee).run accounts).run).run []
