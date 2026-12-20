def pay {m : Type -> Type} [Monad m] [MonadStateOf Nat m] [MonadExceptOf String m]
    (price : Nat) : m Unit := do
  let purse <- get
  if purse < price then throw s!"{purse} is not enough"
  set (purse - price)

#eval (pay 4 : StateT Nat (Except String) Unit).run 10
#eval (pay 40 : ExceptT String (StateM Nat) Unit).run.run 10
