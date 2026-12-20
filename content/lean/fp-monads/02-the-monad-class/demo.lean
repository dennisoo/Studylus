structure Logged (α : Type) where
  notes : List String
  value : α
  deriving Repr, BEq

instance : Monad Logged where
  pure x := Logged.mk [] x
  bind a f :=
    let b := f a.value
    Logged.mk (a.notes ++ b.notes) b.value

def addTax (price : Nat) : Logged Nat :=
  Logged.mk [s!"tax: +{price / 5}"] (price + price / 5)

def addShipping (price : Nat) : Logged Nat :=
  Logged.mk ["shipping: +4"] (price + 4)

#eval (pure 100 : Logged Nat) >>= addTax >>= addShipping
#eval (fun n => n + 1) <$> Logged.mk ["counted"] 6
