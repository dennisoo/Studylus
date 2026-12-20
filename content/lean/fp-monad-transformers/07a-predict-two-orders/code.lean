def work {m : Type -> Type} [Monad m] [MonadStateOf Nat m] [MonadExceptOf String m] (n : Nat) : m Nat := do
  modify (fun s => s + 1)
  if n == 0 then throw "zero"
  modify (fun s => s * 10)
  return 100 / n

def safe {m : Type -> Type} [Monad m] [MonadStateOf Nat m] [MonadExceptOf String m] (n : Nat) : m Nat := do
  try work n catch _ => return 7

abbrev A := StateT Nat (Except String)
abbrev B := ExceptT String (StateM Nat)

#eval (work 5 : A Nat).run 1
#eval (work 5 : B Nat).run.run 1
#eval (work 0 : A Nat).run 1
#eval (work 0 : B Nat).run.run 1
#eval (safe 0 : A Nat).run 1
#eval (safe 0 : B Nat).run.run 1
