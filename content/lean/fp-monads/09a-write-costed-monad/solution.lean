structure Costed (α : Type) where
  cost : Nat
  value : α
  deriving Repr, BEq

instance : Monad Costed where
  pure x := Costed.mk 0 x
  bind a f :=
    let b := f a.value
    Costed.mk (a.cost + b.cost) b.value

def spend (n : Nat) : Costed Unit :=
  Costed.mk n ()

def position (target : Nat) : List Nat -> Costed (Option Nat)
  | [] => pure none
  | x :: rest => do
    spend 1
    if x == target then
      pure (some 0)
    else
      let found <- position target rest
      pure (found.map (fun i => i + 1))
