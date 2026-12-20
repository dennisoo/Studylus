structure Logged (α : Type) where
  notes : List String
  value : α
  deriving Repr, BEq

instance : Monad Logged where
  pure x := Logged.mk [] x
  bind a f :=
    let b := f a.value
    Logged.mk (a.notes ++ b.notes) b.value

def step (n : Nat) : Logged Nat := Logged.mk [s!"step {n}"] (n + 1)

#eval (pure 5 >>= step) == step 5
#eval (step 5 >>= pure) == step 5
#eval ((step 1 >>= step) >>= step) == (step 1 >>= fun x => step x >>= step)
